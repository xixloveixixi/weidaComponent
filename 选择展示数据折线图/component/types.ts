
// 原始类型定义保持不变
export interface SceneReadyCallback {
 
}

export interface ComponentProps {
  onSceneReady?: (sceneManager: SceneReadyCallback) => void;
  [key: string]: any;
}

// 文件搜索相关类型定义

/**
 * 文件搜索参数接口
 */
export interface SearchFileParams {
  page?: number;
  size?: number;
  keyword?: string;
  type?: string;
  [key: string]: any;
}

/**
 * 单个文件项接口
 */
export interface FileItem {
  id: string;
  fileName: string;
  fileType: string;
  fileSize?: string;
  createTime?: string;
  fileUrl?: string;
  [key: string]: any;
}

/**
 * 文件搜索结果接口
 */
export interface SearchFileResult {
  code: number;
  data: {
    items?: FileItem[];
    list?: FileItem[];
    total?: number;
    [key: string]: any;
  };
  message?: string;
  [key: string]: any;
}

/**
 * 弹窗文件对象接口
 */
export interface PopFileItem {
  fileName: string;
  fileUrl: string;
  [key: string]: any;
}

