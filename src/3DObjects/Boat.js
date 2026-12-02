import { Suspense, useEffect } from "react";
import React, { useRef } from 'react'
import { useFrame } from "@react-three/fiber";
import { useGLTF } from '@react-three/drei'

function floor(x) {
    return Math.floor(x);
}

function dot(a, b) {
    return a.map((_, i) => a[i] * b[i]).reduce((m, n) => m + n);
}

function mod(a, b) {
    return Math.round(a % b);
}

function fract(a) {
    return (a % 1);
}

// function cnoise(P) {
//     var Pi0 = floor(P);
//     var Pi1 = [Pi0[0] + 1, Pi0[1] + 1, Pi0[2] + 1];
//     Pi0 = mod(Pi0, 289.0);
//     Pi1 = mod(Pi1, 289.0);
//     var Pf0 = fract(P);
//     var Pf1 = [Pf0[0] - 1, Pf0[1] - 1, Pf0[2] - 1];
//     var ix = [Pi0[0], Pi1[0], Pi0[0], Pi1[0]];
//     var iy = [Pi0[1], Pi0[1], Pi1[1], Pi1[1]];
//     var iz0 = [Pi0[2], Pi0[2], Pi0[2], Pi0[2]];
//     var iz1 = [Pi1[2], Pi1[2], Pi1[2], Pi1[2]];
//     var ixy = permute(vec4.add([], permute(ix), iy));
//     var ixy0 = permute([ixy[0] + iz0[0], ixy[1] + iz0[1], ixy[2] + iz0[2], ixy[3] + iz0[3]]);
//     var ixy1 = permute([ixy[0] + iz1[0], ixy[1] + iz1[1], ixy[2] + iz1[2], ixy[3] + iz1[3]]);
//     var gx0 = [ixy0[0] / 7.0, ixy0[1] / 7.0, ixy0[2] / 7.0, ixy0[3] / 7.0];
//     var gy0 = fract(floor(gx0).map(function (_) { return _ / 7.0; })).map(function (_) { return _ - 0.5; });
//     gx0 = fract(gx0);
//     var gz0 = vec4.subtract([], vec4.subtract([], [0.5, 0.5, 0.5, 0.5], abs(gx0)), abs(gy0));
//     var sz0 = step(gz0, [0, 0, 0, 0]);
//     gx0 = vec4.subtract([], gx0, vec4.multiply([], sz0, (step(0.0, gx0).map(function (_) { return _ - 0.5; }))));
//     gy0 = vec4.subtract([], gy0, vec4.multiply([], sz0, (step(0.0, gy0).map(function (_) { return _ - 0.5; }))));
//     var gx1 = [ixy1[0] / 7.0, ixy1[1] / 7.0, ixy1[2] / 7.0, ixy1[3] / 7.0];
//     var gy1 = fract(floor(gx1).map(function (_) { return _ / 7.0; })).map(function (_) { return _ - 0.5; });
//     gx1 = fract(gx1);
//     var gz1 = vec4.subtract([], vec4.subtract([], [0.5, 0.5, 0.5, 0.5], abs(gx1)), abs(gy1));
//     var sz1 = step(gz1, [0, 0, 0, 0]);
//     gx1 = vec4.subtract([], gx1, vec4.multiply([], sz1, (step(0.0, gx1).map(function (_) { return _ - 0.5; }))));
//     gy1 = vec4.subtract([], gy1, vec4.multiply([], sz1, (step(0.0, gy1).map(function (_) { return _ - 0.5; }))));
//     var g000 = [gx0[0], gy0[0], gz0[0]];
//     var g100 = [gx0[1], gy0[1], gz0[1]];
//     var g010 = [gx0[2], gy0[2], gz0[2]];
//     var g110 = [gx0[3], gy0[3], gz0[3]];
//     var g001 = [gx1[0], gy1[0], gz1[0]];
//     var g101 = [gx1[1], gy1[1], gz1[1]];
//     var g011 = [gx1[2], gy1[2], gz1[2]];
//     var g111 = [gx1[3], gy1[3], gz1[3]];
//     var norm0 = taylorInvSqrt([dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)]);
//     g000 = [g000[0] * norm0[0], g000[1] * norm0[0], g000[2] * norm0[0]];
//     g010 = [g010[0] * norm0[1], g010[1] * norm0[1], g010[2] * norm0[1]];
//     g100 = [g100[0] * norm0[2], g100[1] * norm0[2], g100[2] * norm0[2]];
//     g110 = [g110[0] * norm0[3], g110[1] * norm0[3], g110[2] * norm0[3]];
//     var norm1 = taylorInvSqrt([dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)]);
//     g001 = [g001[0] * norm1[0], g001[1] * norm1[0], g001[2] * norm1[0]];
//     g011 = [g011[0] * norm1[1], g011[1] * norm1[1], g011[2] * norm1[1]];
//     g101 = [g101[0] * norm1[2], g101[1] * norm1[2], g101[2] * norm1[2]];
//     g111 = [g111[0] * norm1[3], g111[1] * norm1[3], g111[2] * norm1[3]];
//     var n000 = dot(g000, Pf0);
//     var n100 = dot(g100, [Pf1[0], Pf0[1], Pf0[2]]);
//     var n010 = dot(g010, [Pf0[0], Pf1[1], Pf0[2]]);
//     var n110 = dot(g110, [Pf1[0], Pf1[1], Pf0[2]]);
//     var n001 = dot(g001, [Pf0[0], Pf0[1], Pf1[2]]);
//     var n101 = dot(g101, [Pf1[0], Pf0[1], Pf1[2]]);
//     var n011 = dot(g011, [Pf0[0], Pf1[1], Pf1[2]]);
//     var n111 = dot(g111, Pf1);
//     var fade_xyz = fade(Pf0);
//     var n_z = mix([NaN, NaN, NaN, NaN], [NaN, NaN, NaN, NaN], fade_xyz[2]);
//     var n_yz = mix([n_z[0], n_z[1]], [n_z[2], n_z[3]], fade_xyz[1]);
//     var n_xyz = mix(n_yz[0], n_yz[1], fade_xyz[0]);
//     return 2.2 * n_xyz;
// }

function fade(t) {
    t = t.slice();
    return [((t[0] * t[0]) * t[0]) * (t[0] * (t[0] * 6.0 - 15.0) + 10.0), ((t[1] * t[1]) * t[1]) * (t[1] * (t[1] * 6.0 - 15.0) + 10.0), ((t[2] * t[2]) * t[2]) * (t[2] * (t[2] * 6.0 - 15.0) + 10.0)];
}

function taylorInvSqrt(r) {
    r = r.slice();
    return [1.79284291400159 - 0.85373472095314 * r[0], 1.79284291400159 - 0.85373472095314 * r[1], 1.79284291400159 - 0.85373472095314 * r[2], 1.79284291400159 - 0.85373472095314 * r[3]];
}

function Model({ ...props }) {
    const group = useRef()
    const { nodes, materials } = useGLTF('/boat.glb')

    useEffect(() => {
        // materials.depthWrite = false;
    }, []);

    useFrame(({ clock }) => {
        group.current.position.y = 0.2 + 0.4 * Math.sin(clock.getElapsedTime() * 2);
        // matRef.current.emissiveIntensity = Math.sin(clock.getElapsedTime());
    });

    return (
        <group ref={group} {...props} dispose={null}>
            <mesh geometry={nodes.Boat.geometry} material={materials.boat_mat} position={[1.19, 0.3, -1.55]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 3, 1.6]} />
        </group>
    )
}

export function Boat(props) {
    useEffect(() => {
        props.onFinish();
    }, []);

    return (
        <Model
            rotation={[0, Math.PI / 2, 0]}
            scale={3}
        />
    )
}