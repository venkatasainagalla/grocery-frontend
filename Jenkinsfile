// Runs Trivy on the checked-out code, which it sees as /src (read-only).
// Version 0.77.0, pinned by digest because attackers replaced some Trivy releases in 2026.
def trivy(args) {
  sh """
    docker run --rm -v "\$WORKSPACE:/src:ro" -v trivy-cache:/root/.cache/trivy \
      ghcr.io/aquasecurity/trivy@sha256:6c905f47039ccead7e05e9c452b9a880e02d5a410d7eb6b70fa71fd9f7f54a36 \
      ${args}
  """
}

pipeline {
  agent any

  // Ask GitHub for new commits about every 2 minutes.
  triggers { pollSCM('H/2 * * * *') }

  options {
    disableConcurrentBuilds()
    timeout(time: 20, unit: 'MINUTES')
  }

  stages {
    // A failure in any stage from here to Unit tests stops the pipeline there,
    // so the old version keeps running.

    // Looks for passwords, tokens and API keys in the code.
    stage('Secret scan') {
      steps {
        trivy('fs --quiet --scanners secret --exit-code 1 /src')
      }
    }

    // The checks run inside the test image, so the server needs no Node.
    stage('Build images') {
      steps {
        // Retried because downloads from Docker Hub sometimes time out.
        retry(3) {
          sh 'docker build --pull --target build -t grocery-frontend-test .'
          sh 'docker build --pull -t grocery-frontend:$BUILD_NUMBER .'
        }
      }
    }

    stage('Lint') {
      steps {
        sh 'docker run --rm grocery-frontend-test npm run lint'
      }
    }

    stage('Unit tests') {
      steps {
        sh 'docker run --rm grocery-frontend-test npm test'
      }
    }

    // Marks the build yellow but still deploys: a new advisory can appear any day, even
    // when the code has not changed. For the image, only problems with a fix are reported.
    stage('Vulnerability scan') {
      steps {
        catchError(buildResult: 'UNSTABLE', stageResult: 'UNSTABLE') {
          sh 'docker run --rm grocery-frontend-test npm audit --audit-level=high'
        }
        catchError(buildResult: 'UNSTABLE', stageResult: 'UNSTABLE') {
          trivy('fs --quiet --scanners vuln,misconfig --severity HIGH,CRITICAL --exit-code 1 /src')
        }
        catchError(buildResult: 'UNSTABLE', stageResult: 'UNSTABLE') {
          sh 'docker save -o image.tar grocery-frontend:$BUILD_NUMBER'
          trivy('image --quiet --scanners vuln --severity HIGH,CRITICAL --ignore-unfixed --exit-code 1 --input /src/image.tar')
        }
      }
      post { always { sh 'rm -f image.tar' } }
    }

    stage('Deploy') {
      steps {
        sh 'docker network inspect appnet >/dev/null 2>&1 || docker network create appnet'
        sh 'docker rm -f grocery-frontend || true'
        sh '''
          docker run -d --name grocery-frontend --network appnet \
            --restart unless-stopped \
            -p 8081:80 \
            grocery-frontend:$BUILD_NUMBER
        '''
      }
    }

    // Checks only the page, so the frontend can deploy even while the backend is down.
    stage('Health check') {
      steps {
        retry(10) {
          sleep 3
          sh 'docker exec grocery-frontend wget -qO- http://127.0.0.1/'
        }
      }
    }
  }

  post {
    failure { sh 'docker logs --tail 50 grocery-frontend || true' }
  }
}
