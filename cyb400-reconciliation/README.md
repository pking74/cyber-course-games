# Control Loop: You Are the Controller

CYB 400, Week 1 (Declarative Model & Reconciliation). Optional, ungraded practice. About 10–15 minutes.

The player is the controller loop for a synthetic `storefront` Deployment (`replicas: 3`) and Service.
Six shifts: bring-up (Deployment controller, ReplicaSet controller, scheduler, kubelet), a crashed
container, a Pod deleted by hand, a node going NotReady, label drift that drops a Pod from the
Service, and an imperative `kubectl scale` that a later apply overwrites.

- **Controls:** mouse or touch; keys `1`–`5` choose an action; `Tab`/`Enter`/`Space` also work.
- **Files:** one self-contained `index.html` (inline CSS and JavaScript, system fonts). Works offline
  from a folder or zip and can be uploaded to Moodle as a File.
- **Data:** none collected; nothing stored.
- **Accuracy:** written against Kubernetes v1.37 behavior. All cluster output is synthetic and
  simplified for teaching, not captured from a cluster.

Facts checked against the Kubernetes documentation while writing: terminating Pods stop counting
toward a ReplicaSet as soon as deletion starts; Pods tolerate the `not-ready`/`unreachable`
taints for 300 seconds by default; Pods in a Deployment use `restartPolicy: Always`.
