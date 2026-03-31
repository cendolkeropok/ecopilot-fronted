import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

interface AnnotationViewerProps {
  dataId: string;
  category: string;
  bbox: number[];
  confidence: number;
}

export function AnnotationViewer({ dataId, category, bbox, confidence }: AnnotationViewerProps) {
  const [zoom, setZoom] = useState(1);

  // 模拟图像尺寸
  const imageWidth = 800;
  const imageHeight = 600;

  return (
    <div className="space-y-4">
      {/* 工具栏 */}
      <div className="flex items-center justify-between bg-gray-50 border rounded-lg p-3">
        <div className="flex items-center gap-2">
          <Badge variant="outline">{category}</Badge>
          <Badge variant="secondary">置信度: {confidence.toFixed(1)}%</Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-sm text-gray-600 min-w-[60px] text-center">
            {(zoom * 100).toFixed(0)}%
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setZoom(Math.min(2, zoom + 0.1))}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => setZoom(1)}>
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* 标注画布 */}
      <div className="border rounded-lg overflow-auto bg-gray-900">
        <div className="relative inline-block" style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
          {/* 模拟图像背景 */}
          <div
            className="relative bg-gradient-to-br from-gray-700 to-gray-800"
            style={{ width: imageWidth, height: imageHeight }}
          >
            {/* 模拟道路场景 */}
            <div className="absolute inset-0">
              {/* 道路 */}
              <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-gray-600 to-gray-500">
                {/* 车道线 */}
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="absolute h-full border-l-4 border-dashed border-yellow-400 opacity-70"
                    style={{ left: `${i * 25}%` }}
                  />
                ))}
              </div>
              
              {/* 天空 */}
              <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-blue-400 to-blue-300" />
              
              {/* 模拟车辆 */}
              <div
                className="absolute bg-blue-500 rounded-sm"
                style={{
                  left: 150,
                  top: 250,
                  width: 100,
                  height: 60,
                }}
              />
              
              {/* 模拟行人 */}
              <div
                className="absolute bg-green-500 rounded-sm"
                style={{
                  left: 450,
                  top: 280,
                  width: 40,
                  height: 80,
                }}
              />
              
              {/* 模拟交通标志 */}
              <div
                className="absolute bg-red-500 rounded-full"
                style={{
                  left: 650,
                  top: 180,
                  width: 50,
                  height: 50,
                }}
              />
            </div>

            {/* 标注边界框 */}
            <div
              className="absolute border-4 border-red-500"
              style={{
                left: bbox[0],
                top: bbox[1],
                width: bbox[2] - bbox[0],
                height: bbox[3] - bbox[1],
              }}
            >
              {/* 标签 */}
              <div className="absolute -top-7 left-0 bg-red-500 text-white px-2 py-1 text-xs font-medium rounded whitespace-nowrap">
                {category} ({confidence.toFixed(1)}%)
              </div>
              
              {/* 角点 */}
              {[[0, 0], [0, bbox[3] - bbox[1]], [bbox[2] - bbox[0], 0], [bbox[2] - bbox[0], bbox[3] - bbox[1]]].map(([x, y], i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 bg-red-500 border-2 border-white rounded-full"
                  style={{
                    left: x === 0 ? -6 : 'auto',
                    right: x === 0 ? 'auto' : -6,
                    top: y === 0 ? -6 : 'auto',
                    bottom: y === 0 ? 'auto' : -6,
                  }}
                />
              ))}
            </div>

            {/* 坐标网格（可选） */}
            <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
          </div>
        </div>
      </div>

      {/* 标注信息 */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">数据ID:</span>
            <span className="font-medium">{dataId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">标注类别:</span>
            <span className="font-medium">{category}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">置信度:</span>
            <span className="font-medium text-green-600">{confidence.toFixed(1)}%</span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">边界框坐标:</span>
            <span className="font-mono text-xs">[{bbox.join(', ')}]</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">框宽度:</span>
            <span className="font-medium">{bbox[2] - bbox[0]} px</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">框高度:</span>
            <span className="font-medium">{bbox[3] - bbox[1]} px</span>
          </div>
        </div>
      </div>

      {/* 标注属性 */}
      <div className="border rounded-lg p-3 bg-gray-50">
        <h4 className="text-sm font-medium mb-2">标注属性</h4>
        <div className="grid grid-cols-3 gap-2">
          <Badge variant="outline">完整可见</Badge>
          <Badge variant="outline">无遮挡</Badge>
          <Badge variant="outline">正面视角</Badge>
        </div>
      </div>
    </div>
  );
}
