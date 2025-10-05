const debounce = (func, timeout = 300) => {
    let timer

    return (...args) => {
        clearTimeout(timer)
        timer = setTimeout(() => { func.apply(this, args) }, timeout)
    }
}

// Lenis scroll setup
const lenis = new Lenis({
    duration: 1.4,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 0.6, // daha az hassas
    smoothTouch: false,
    touchMultiplier: 1.5, // mobilde de biraz daha az
    infinite: false
})


function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// Images for slider
const images = [
    'public/img/h1.png',
    'public/img/h2.png',
    'public/img/h3.png',
    'public/img/h4.png',
    'public/img/h5.png',
    'public/img/h6.png',
    'public/img/h7.png',
]

// DOM elements
const watermarkWrap = document.querySelector('#watermark-wrap')
const watermarkText = document.querySelector('#watermark-text')
const wrap = document.querySelector('#wrap')
const myCanvas = document.querySelector('#canvas') // canvas adı değişti

// Canvas resize function
const resizeCanvas = (myCamera, myRenderer) => {
    myCamera.aspect = window.innerWidth / window.innerHeight
    myCamera.updateProjectionMatrix()

    myRenderer.setSize(window.innerWidth, window.innerHeight)
    myRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
}

// GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger)

const tlWatermark = gsap.timeline({
    scrollTrigger: {
        trigger: watermarkWrap,
        start: 'top top',
        end: '+=600%',
        scrub: true,
        pin: true,
        pinSpacing: false
    },
    defaults: { ease: 'none' }
})

tlWatermark.fromTo(
    watermarkText,
    { x: '20%' },
    { x: '-60%' }
)

const st = ScrollTrigger.create({
    trigger: wrap,
    start: 'top top',
    end: '+=500%',
    pin: true
})

// THREE.js setup
const myScene = new THREE.Scene()
const myCamera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100)
myCamera.position.z = 1.75
myCamera.position.y = 0.3
myCamera.rotation.z = 2 * Math.PI * 0.01

const textureLoader = new THREE.TextureLoader()
images.unshift(images[images.length - 2], images[images.length - 1])
images.splice(images.length - 2, 2)
const textures = images.map(image => textureLoader.load(image))

const geometry = new THREE.PlaneGeometry(1, 0.75, 10, 10)

const uOffset = new THREE.Vector2(0, 0)
const items = []
for (let i = 0; i < textures.length; i++) {
    const mesh = new THREE.Mesh(
        geometry,
        new THREE.ShaderMaterial({
            uniforms: {
                uOffset: { value: uOffset },
                uTexture: { value: textures[i] },
                uAlpha: { value: 1.0 }
            },
            vertexShader: `
                float PI = 3.141592653589793;

                uniform vec2 uOffset;
                varying vec2 vUv;

                vec3 deformationCurve(vec3 position, vec2 uv) {
                    position.x = position.x - (sin(uv.y * PI) * uOffset.x);
                    return position;
                }

                void main() {
                    vUv = uv;
                    vec3 newPosition = deformationCurve(position, uv);
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec2 uOffset;
                uniform sampler2D uTexture;
                uniform float uAlpha;
                varying vec2 vUv;

                vec3 rgbShift(sampler2D textureImage, vec2 uv, vec2 offset) {
                    vec2 rg = texture2D(textureImage, uv).rg;
                    float b = texture2D(textureImage, uv + offset).b;
                    return vec3(rg, b);
                }

                void main() {
                    vec3 color = rgbShift(uTexture, vUv, uOffset);
                    gl_FragColor = vec4(color, uAlpha);
                }
            `
        })
    )
    items.push({ mesh, index: i })
    myScene.add(mesh) // scene → myScenec
}

const myRenderer = new THREE.WebGLRenderer({ canvas: myCanvas, alpha: true, antialias: true }) // renderer adı değişti
myRenderer.setSize(window.innerWidth, window.innerHeight)
myRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

const updateMeshes = () => {
    const width = 1.1
    const wholeWidth = items.length * width


    items.forEach((item) => {
        item.mesh.position.x = ((width * item.index) - (st.progress * 6) + (42069 * wholeWidth)) % wholeWidth - 2 * width
        item.mesh.rotation.y = 2 * Math.PI * 0.03
    })
}

const render = () => {
    if (st.isActive) {
        uOffset.set(st.getVelocity() * 0.00002, 0)
    } else {
        uOffset.set(0, 0)
    }

    updateMeshes()
    myRenderer.render(myScene, myCamera) // renderer ve scene değişti

    requestAnimationFrame(render)
}

requestAnimationFrame(render)

// Resize listener
window.addEventListener('resize', () => debounce(resizeCanvas(myCamera, myRenderer)))



// hizmet detaylı saydalar gözğksğn die

