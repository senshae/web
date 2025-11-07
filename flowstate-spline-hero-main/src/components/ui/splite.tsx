import { Suspense, lazy, useState, useEffect } from 'react'
const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!gl;
  } catch (e) {
    return false;
  }
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const [error, setError] = useState(false);
  const [webGLSupported, setWebGLSupported] = useState(true);
  
  useEffect(() => {
    const supported = checkWebGLSupport();
    setWebGLSupported(supported);
    if (!supported) {
      setError(true);
    }
  }, []);
  
  if (error || !webGLSupported) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-neutral-900 to-black">
        <div className="text-center p-6">
          <div className="text-white/90 text-lg font-semibold mb-2">
            3D Preview Unavailable
          </div>
          <div className="text-white/60 text-sm">
            WebGL is required to display 3D content
          </div>
        </div>
      </div>
    );
  }

  return (
    <Suspense 
      fallback={
        <div className="w-full h-full flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-4 border-neutral-300/20 border-t-white rounded-full animate-spin" />
            <span className="text-sm text-neutral-400">Loading 3D scene...</span>
          </div>
        </div>
      }
    >
      {webGLSupported && !error && (
        <Spline
          scene={scene}
          className={className}
          onLoad={() => console.log('Spline scene loaded successfully')}
          onError={(e) => {
            console.error('Spline error:', e);
            setError(true);
          }}
        />
      )}
    </Suspense>
  )
}
