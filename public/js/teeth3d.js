// Canvas ve scene
const canvas = document.getElementById("canvas3d");
const scene = new THREE.Scene();

// Kamera
const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
camera.position.set(0, 0, 3);
camera.lookAt(0, 0, 0);

// Renderer
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(canvas.clientWidth, canvas.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// --- Işıklar ---

// Z ekseninden gelen directional ışık
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(0, 0, 0.1); // kamera doğrultusunda
scene.add(dirLight);

// Hafif ambient ışık
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

// GLTFLoader ile tooth model
const loader = new THREE.GLTFLoader();
let tooth;
loader.load('public/3d/tooth.glb', function (gltf) {
    tooth = gltf.scene;

    // Modeli ölçekle
    const box = new THREE.Box3().setFromObject(tooth);
    const size = box.getSize(new THREE.Vector3());
    const maxAxis = Math.max(size.x, size.y, size.z);
    tooth.scale.multiplyScalar(1.5 / maxAxis);

    // Modeli biraz aşağı taşı
    tooth.position.y -= 0.1;

    scene.add(tooth);
}, undefined, function (error) {
    console.error("Model yüklenemedi:", error);
});

// Animasyon döngüsü
function animate() {
    requestAnimationFrame(animate);
    if (tooth) tooth.rotation.y += 0.01;
    renderer.render(scene, camera);
}
animate();

// Responsive canvas
window.addEventListener('resize', () => {
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
});
