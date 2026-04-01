window.onload = () => {
  document.getElementById("loader").style.display = "none";
};

function checkPass() {
  const val = document.getElementById("pass").value.toLowerCase();
  if (val === "muniya") {
    document.getElementById("lockScreen").style.display = "none";
  } else {
    alert("hint: someone special 😉");
  }
}

/* cursor */
const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

/* THREE */
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({canvas: document.getElementById("bg")});

renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 5;

const geo = new THREE.BufferGeometry();
const arr = new Float32Array(1000 * 3);

for (let i = 0; i < arr.length; i++) {
  arr[i] = (Math.random() - 0.5) * 10;
}

geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));

const stars = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.02 }));
scene.add(stars);

function animate() {
  requestAnimationFrame(animate);
  stars.rotation.y += 0.0005;
  renderer.render(scene, camera);
}
animate();

/* transition */
window.addEventListener("click", () => {
  document.getElementById("space").style.display = "none";
  document.getElementById("story").classList.remove("hidden");

  setTimeout(() => {
    document.getElementById("music").play();
  }, 500);
});