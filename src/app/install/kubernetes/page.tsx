import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"
import Footer from "../../../components/Footer"

export default function KubernetesInstallPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">☸️ Kubernetes Installation Guide</h1>

            <div className="mb-8">
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                Kubernetes (K8s) is the industry-standard platform for deploying, scaling, and managing
                containerized applications. This guide covers Kubernetes installation and deploying QuickFitAI microservices.
              </p>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-400 p-4 mb-8">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    <strong>Requirements:</strong> Docker, 2 CPU cores, 4GB RAM minimum, Linux/Windows/Mac
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🖥️ Minikube (Development)</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 1: Install Minikube</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-2">Windows (Chocolatey)</h4>
                        <pre className="bg-gray-800 text-green-400 p-3 rounded text-sm">
                          <code>{`choco install minikube`}</code>
                        </pre>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Linux</h4>
                        <pre className="bg-gray-800 text-green-400 p-3 rounded text-sm">
                          <code>{`curl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64
sudo install minikube-linux-amd64 /usr/local/bin/minikube`}</code>
                        </pre>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 2: Install kubectl</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Windows (Chocolatey)
choco install kubernetes-cli

# Linux
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl`}</code>
                    </pre>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 3: Start Minikube</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Start Minikube cluster
minikube start --driver=docker

# Check status
minikube status

# Enable ingress addon
minikube addons enable ingress`}</code>
                    </pre>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🐳 Kind (Kubernetes in Docker)</h2>
                <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    Kind is great for testing Kubernetes on your local machine:
                  </p>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                    <code>{`# Install Kind
# Windows (Chocolatey)
choco install kind

# Linux/macOS
curl -Lo ./kind https://kind.sigs.k8s.io/dl/v0.20.0/kind-linux-amd64
chmod +x ./kind
sudo mv ./kind /usr/local/bin/

# Create cluster
kind create cluster --name quickfitai

# Verify
kubectl cluster-info --context kind-quickfitai`}</code>
                  </pre>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">☸️ Production Kubernetes Setup</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Managed Kubernetes Services</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg text-center">
                        <div className="text-2xl mb-2">☁️</div>
                        <h4 className="font-medium">Google GKE</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Managed Kubernetes on Google Cloud</p>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg text-center">
                        <div className="text-2xl mb-2">🟦</div>
                        <h4 className="font-medium">AWS EKS</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Amazon Elastic Kubernetes Service</p>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg text-center">
                        <div className="text-2xl mb-2">🟣</div>
                        <h4 className="font-medium">Azure AKS</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Azure Kubernetes Service</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Self-Hosted Options</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                      <li><strong>K3s:</strong> Lightweight Kubernetes for edge computing</li>
                      <li><strong>MicroK8s:</strong> Zero-ops Kubernetes for workstations/servers</li>
                      <li><strong>Kubeadm:</strong> Bootstrap Kubernetes the hard way</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🚀 Deploying QuickFitAI</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Sample Deployment YAML</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# mongodb-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: mongodb
spec:
  replicas: 1
  selector:
    matchLabels:
      app: mongodb
  template:
    metadata:
      labels:
        app: mongodb
    spec:
      containers:
      - name: mongodb
        image: mongo:latest
        ports:
        - containerPort: 27017
        env:
        - name: MONGO_INITDB_ROOT_USERNAME
          value: "admin"
        - name: MONGO_INITDB_ROOT_PASSWORD
          value: "password"
        volumeMounts:
        - name: mongo-storage
          mountPath: /data/db
      volumes:
      - name: mongo-storage
        persistentVolumeClaim:
          claimName: mongo-pvc

---
apiVersion: v1
kind: Service
metadata:
  name: mongodb-service
spec:
  selector:
    app: mongodb
  ports:
  - port: 27017
    targetPort: 27017`}</code>
                    </pre>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Deploy Commands</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Apply deployments
kubectl apply -f mongodb-deployment.yaml
kubectl apply -f rabbitmq-deployment.yaml
kubectl apply -f eureka-deployment.yaml

# Check pod status
kubectl get pods

# Check services
kubectl get services

# View logs
kubectl logs -f deployment/mongodb

# Scale deployment
kubectl scale deployment mongodb --replicas=3`}</code>
                    </pre>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🔧 Kubernetes Tools</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-lg font-medium mb-3">Helm (Package Manager)</h3>
                    <pre className="bg-gray-800 text-green-400 p-3 rounded text-sm mb-3">
                      <code>{`# Install Helm
curl https://get.helm.sh/helm-v3.13.0-linux-amd64.tar.gz -o helm.tar.gz
tar -zxvf helm.tar.gz
sudo mv linux-amd64/helm /usr/local/bin/

# Add QuickFitAI chart repo
helm repo add quickfitai https://charts.quickfitai.com
helm install quickfitai quickfitai/quickfitai`}</code>
                    </pre>
                  </div>

                  <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-lg font-medium mb-3">Kustomize (Configuration)</h3>
                    <pre className="bg-gray-800 text-green-400 p-3 rounded text-sm mb-3">
                      <code>{`# Directory structure
kustomization/
├── base/
│   ├── deployment.yaml
│   ├── service.yaml
│   └── kustomization.yaml
└── overlays/
    ├── dev/
    │   └── kustomization.yaml
    └── prod/
        └── kustomization.yaml

# Apply configuration
kubectl apply -k overlays/dev/`}</code>
                    </pre>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🧪 Testing Kubernetes Setup</h2>
                <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-400 p-4">
                  <h3 className="text-lg font-medium mb-2">Verification Commands</h3>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto mb-3">
                    <code>{`# Check cluster status
kubectl cluster-info

# List nodes
kubectl get nodes

# Check pod health
kubectl get pods --all-namespaces

# Test deployment
kubectl run test-pod --image=nginx --port=80
kubectl expose pod test-pod --type=NodePort --port=80
kubectl get services`}</code>
                  </pre>
                  <ul className="list-disc list-inside space-y-1 text-green-700 dark:text-green-300">
                    <li>Kubernetes API server is accessible</li>
                    <li>Nodes are in Ready state</li>
                    <li>CoreDNS and other system pods are running</li>
                    <li>Basic pod deployment works</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🔍 Monitoring & Troubleshooting</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Useful Commands</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Debug pod issues
kubectl describe pod <pod-name>
kubectl logs <pod-name> --previous

# Check resource usage
kubectl top nodes
kubectl top pods

# Network debugging
kubectl exec -it <pod-name> -- /bin/bash
kubectl port-forward <pod-name> 8080:8080

# Clean up
kubectl delete pod,svc,deployment --all`}</code>
                    </pre>
                  </div>

                  <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-4">
                    <h3 className="text-lg font-medium mb-2">Common Issues</h3>
                    <ul className="list-disc list-inside space-y-2 text-yellow-700 dark:text-yellow-300">
                      <li><strong>ImagePullBackOff:</strong> Check image name and registry access</li>
                      <li><strong>Pending pods:</strong> Insufficient resources or scheduling constraints</li>
                      <li><strong>CrashLoopBackOff:</strong> Application errors, check logs</li>
                      <li><strong>Network issues:</strong> Verify service selectors and port configurations</li>
                    </ul>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </main>
  )
}