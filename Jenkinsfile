pipeline {
    agent any
    stages {
        stage('Clone') {
            steps {
                echo 'Cloning from Airiel\'s GitHub...'
            }
        }
        stage('Build Automation') {
            steps {
                echo 'Running Build Automation for BSW01085317...'
                sh 'npm install'
            }
        }
        stage('Docker Build') {
            steps {
                sh 'docker build -t student-app-airiel:latest .'
            }
        }
        stage('Deploy to K8s') {
            steps {
                sh 'kubectl apply -f k8s/'
            }
        }
    }
}
