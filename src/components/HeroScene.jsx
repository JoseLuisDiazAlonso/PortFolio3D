import {useRef, useEffect, useMemo} from 'react';
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMouseMotion } from '../hooks/useMouseMotion';
import { FloatingChip } from './FloatingChip';

const ISO_X = Math.atan(1 / Math.SQRT2);
const ISO_Y = Math.PI / 4;

const MAX_TILT_X = 0.3; //Inclinación máxima arriba/abajo (radianes)
const MAX_TILT_Y = 0.4; //Inclinación máxima izquierda/derecha
const SMOOTHING = 4; //cuanto más alto, más rápido alcanza al ratón

function Cube({ edges }) {
    const mouseGroup = useRef(); //Caja exterior sigue al raton
    const spinGroup = useRef(); //Caja intermedia que gira sola.
    const pointer = useRef({x: 0, y: 0}); //Posición inicial del ratón de -1 a 1

    //1.Escuchamos al ratón en toda la ventana
    useEffect(() => {
        const handleMove = (e) => {
            pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
            pointer.current.y = -((e.clientY / window.innerHeight) * 2 -1); 
        }
        window.addEventListener('pointermove', handleMove);
        return () => window.removeEventListener('pointermove', handleMove);
    }, [])

    useFrame((state, delta) => {
        //2.Calculamos la rotación objetivo
        const targetX = -pointer.current.y * MAX_TILT_X;
        const targetY = pointer.current.x * MAX_TILT_Y;

        //3.Nos acercamos al objetivo poco a poco

        const g = mouseGroup.current;
        g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, SMOOTHING, delta);
        g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, SMOOTHING, delta);

        //Giro automático
        spinGroup.current.rotation.y += 0.3 * delta;
    })

    return (
        <group ref={mouseGroup}>
            <group ref={spinGroup}>
                <group rotation={[ISO_X, ISO_Y, 0]} >
                    <lineSegments geometry={edges}>
                    <lineBasicMaterial color="#22d3ee" />
                </lineSegments>
                </group>
                
            </group>
        </group>
    );
}

const chips = [
    {label: '</>', className: 'top-[15%] left-0', depth:25, delay: 0},
    {label: 'K', className: 'top-[20%] right-0', depth: 12, delay: 1},
    {label: 'JS', className:'bottom-[15%] left-[5%]', depth: 18, delay: 2},
    {label: 'Py', className: 'bottom-[10%] right-[15%]', depth: 30, delay: 0.5},
];

const HeroScene = () => {

    const mouse = useMouseMotion(); 

    const edges = useMemo (() => {
        const box = new THREE.BoxGeometry(1.5, 1.5, 1.5);
        return new THREE.EdgesGeometry(box);
    }, [])

    return (
       <div className="relative w-full aspect-square max-w-[500px]">
        <Canvas
        camera = {{position: [0,0,5], fov: 45}} dpr = {[1,2]}>
            <Cube edges={edges} />
        </Canvas>
        {chips.map((chip) => (
            <FloatingChip key={chip.label} {...chip} mouse={mouse} />
        ))}
       </div>
    )
}

export default HeroScene

