pipeline {
    agent any

    triggers {
        githubPush()
    }

    options {
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    stages {
        stage('Type check') {
            steps {
                script {
                    docker.image('node:24-alpine').inside('-u root') {
                        sh '''
                            npm ci
                            npm run typecheck
                        '''
                    }
                }
            }
        }

        stage('K6 Test') {
            steps {
                script {
                    docker.image('grafana/k6:latest').inside('--entrypoint=""') {
                        sh '''
                            k6 version
                            k6 run src/get-200-status-test.ts
                        '''
                    }
                }
            }
        }
    }
}
