import { useState } from "react";

const TRIANGLE_URL =
  "https://ludi.com.co/_next/image?url=https%3A%2F%2Ffirebasestorage.googleapis.com%2Fv0%2Fb%2Fgrand-proton-461920-s8.firebasestorage.app%2Fo%2Fweb-images%252FLogo.svg%3Falt%3Dmedia%26token%3D10bbca61-0e9b-4fb3-9e6b-075157d1d72f&w=128&q=75";

export default function TriangleSvg() {
  const [position, setPosition] = useState({ x: 500, y: 250 }); // posición inicial
  const [dragging, setDragging] = useState(false); // estado de arrastre
  const [rotation, setRotation] = useState(0); // ángulo para la rotación
  const size = 250;

  const getPosition = (event) => {
    const rect = event.currentTarget.getBoundingClientRect(); // posición del SVG en pantalla

    return {
      x: event.clientX - rect.left, // posición total - posición del SVG
      y: event.clientY - rect.top,
    };
  };

  const handleBackgroundDown = (event) => {
    event.preventDefault();

    if (event.button === 2) {
      // clic derecho  girar izquierda
      setRotation((prev) => prev - 15);
    } else {
      // clic izquierdo  girar derecha
      setRotation((prev) => prev + 15);
    }
  };

  const handleImageDown = (event) => {
    // iniciar arrastre solo sobre svg
    event.stopPropagation();
    setDragging(true);
  };

  const handleMove = (event) => {
    if (!dragging) return; // solo mover si estoy arrastrando
    const { x, y } = getPosition(event);
    setPosition({ x, y });
  };

  const handleUp = () => {
    setDragging(false); // terminar arrastre
  };

  return (
    <svg
      width="100%"
      viewBox="0 0 1000 500"
      className="triangle-container"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) {
          handleBackgroundDown(event);
        }
      }}
      onPointerMove={handleMove}
      onPointerUp={handleUp}
      onContextMenu={(event) => event.preventDefault()}
    >
      <image
        href={TRIANGLE_URL}
        x={position.x - size / 2} // centrar en X
        y={position.y - size / 2} // centrar en Y
        width={size}
        height={size}
        onPointerDown={handleImageDown}
        className="triangle-img"
        transform={`rotate(${rotation}, ${position.x}, ${position.y})`} // rotar sobre el mismo centro
      />
    </svg>
  );
}
