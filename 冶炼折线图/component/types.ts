
// 原始类型定义保持不变
export interface SceneReadyCallback {
 
}

export interface ComponentProps {
  onSceneReady?: (sceneManager: SceneReadyCallback) => void;
  [key: string]: any;
}
