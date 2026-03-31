import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "../components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { Plus, Download, Send, Eye, Undo2, Package } from "lucide-react";
import { toast } from "sonner";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

const mockBatches = [
  {
    id: "BATCH001",
    project: "自动驾驶场景标注",
    projectId: "PRJ001",
    dataCount: 5000,
    fileSize: "2.3 GB",
    range: "数据ID: 1-5000",
    status: "已交付",
    createTime: "2026-03-18",
    deliveryTime: "2026-03-20",
    accuracy: 95.5,
  },
  {
    id: "BATCH002",
    project: "智能客服对话标注",
    projectId: "PRJ002",
    dataCount: 2000,
    fileSize: "850 MB",
    range: "任务包: PKG001-PKG005",
    status: "待交付",
    createTime: "2026-03-20",
    deliveryTime: "",
    accuracy: 92.3,
  },
  {
    id: "BATCH003",
    project: "医疗影像识别标注",
    projectId: "PRJ003",
    dataCount: 3000,
    fileSize: "5.1 GB",
    range: "时间范围: 3月1日-3月15日",
    status: "待打包",
    createTime: "2026-03-22",
    deliveryTime: "",
    accuracy: 98.1,
  },
  {
    id: "BATCH004",
    project: "自动驾驶场景标注",
    projectId: "PRJ001",
    dataCount: 1500,
    fileSize: "720 MB",
    range: "数据ID: 5001-6500",
    status: "已驳回",
    createTime: "2026-03-19",
    deliveryTime: "",
    accuracy: 88.2,
  },
];

export function DataDelivery() {
  const [batches, setBatches] = useState(mockBatches);
  const [filterProject, setFilterProject] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState<any>(null);
  const [packingProgress, setPackingProgress] = useState(0);
  const [isPacking, setIsPacking] = useState(false);

  const [newBatch, setNewBatch] = useState({
    project: undefined as string | undefined,
    rangeType: "task",
    batchName: "",
    format: "JSON",
  });

  const filteredBatches = batches.filter((batch) => {
    const matchesProject = filterProject === "all" || batch.projectId === filterProject;
    const matchesStatus = filterStatus === "all" || batch.status === filterStatus;
    return matchesProject && matchesStatus;
  });

  const handleCreateBatch = () => {
    if (!newBatch.project || !newBatch.batchName) {
      toast.error("请填写必填项");
      return;
    }

    const batch = {
      id: `BATCH${String(batches.length + 1).padStart(3, '0')}`,
      project: newBatch.project,
      projectId: `PRJ${String(Math.floor(Math.random() * 3) + 1).padStart(3, '0')}`,
      dataCount: Math.floor(Math.random() * 5000) + 1000,
      fileSize: `${(Math.random() * 5 + 0.5).toFixed(1)} GB`,
      range: "数据ID: 1-1000",
      status: "待打包",
      createTime: new Date().toISOString().split('T')[0],
      deliveryTime: "",
      accuracy: Math.floor(Math.random() * 10) + 90,
    };

    setBatches([...batches, batch]);
    setShowCreateDialog(false);
    setNewBatch({
      project: undefined as string | undefined,
      rangeType: "task",
      batchName: "",
      format: "JSON",
    });
    toast.success("交付批次创建成功");
  };

  const handlePack = (batch: any) => {
    setIsPacking(true);
    setPackingProgress(0);
    
    const interval = setInterval(() => {
      setPackingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsPacking(false);
          
          // 更新批次状态
          setBatches(batches.map(b => 
            b.id === batch.id ? { ...b, status: "待交付" } : b
          ));
          
          toast.success("打包完成");
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const handleDeliver = (batch: any) => {
    setBatches(batches.map(b => 
      b.id === batch.id ? { 
        ...b, 
        status: "已交付",
        deliveryTime: new Date().toISOString().split('T')[0]
      } : b
    ));
    toast.success("数据包已交付");
  };

  const handleRevoke = (batch: any) => {
    setBatches(batches.map(b => 
      b.id === batch.id ? { ...b, status: "待打包", deliveryTime: "" } : b
    ));
    toast.success("已撤回交付批次");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "已交付":
        return "default";
      case "待交付":
        return "secondary";
      case "待打包":
        return "outline";
      case "已驳回":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* 操作栏 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>数据包交付</CardTitle>
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  新建交付批次
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>新建交付批次</DialogTitle>
                  <DialogDescription>
                    选择已完成标注和质检的项目数据进行打包交付
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>关联项目 *</Label>
                    <Select
                      value={newBatch.project}
                      onValueChange={(value) => setNewBatch({ ...newBatch, project: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="请选择项目" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="自动驾驶场景标注">自动驾驶场景标注</SelectItem>
                        <SelectItem value="智能客服对话标注">智能客服对话标注</SelectItem>
                        <SelectItem value="医疗影像识别标注">医疗影像识别标注</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>数据范围选择</Label>
                    <Tabs value={newBatch.rangeType} onValueChange={(value) => setNewBatch({ ...newBatch, rangeType: value })}>
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="task">按任务包</TabsTrigger>
                        <TabsTrigger value="id">按数据ID</TabsTrigger>
                        <TabsTrigger value="all">全量选择</TabsTrigger>
                      </TabsList>
                      <TabsContent value="task" className="space-y-2">
                        <Label>选择任务包</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="请选择任务包" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pkg1">PKG001 (1000条)</SelectItem>
                            <SelectItem value="pkg2">PKG002 (1500条)</SelectItem>
                            <SelectItem value="pkg3">PKG003 (800条)</SelectItem>
                          </SelectContent>
                        </Select>
                      </TabsContent>
                      <TabsContent value="id" className="space-y-2">
                        <Label>数据ID范围</Label>
                        <div className="flex items-center gap-2">
                          <Input placeholder="起始ID" />
                          <span>至</span>
                          <Input placeholder="结束ID" />
                        </div>
                      </TabsContent>
                      <TabsContent value="all">
                        <p className="text-sm text-gray-600">将选择该项目下所有已完成的数据</p>
                      </TabsContent>
                    </Tabs>
                  </div>

                  <div className="space-y-2">
                    <Label>批次命名 *</Label>
                    <Input
                      placeholder="自动生成批次名称,可自定义修改"
                      value={newBatch.batchName}
                      onChange={(e) => setNewBatch({ ...newBatch, batchName: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>交付格式</Label>
                    <Select
                      value={newBatch.format}
                      onValueChange={(value) => setNewBatch({ ...newBatch, format: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="JSON">JSON</SelectItem>
                        <SelectItem value="CSV">CSV</SelectItem>
                        <SelectItem value="XML">XML</SelectItem>
                        <SelectItem value="custom">自定义格式</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    取消
                  </Button>
                  <Button onClick={handleCreateBatch}>
                    创建批次
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <Select value={filterProject} onValueChange={setFilterProject}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="筛选项目" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部项目</SelectItem>
                <SelectItem value="PRJ001">自动驾驶场景标注</SelectItem>
                <SelectItem value="PRJ002">智能客服对话标注</SelectItem>
                <SelectItem value="PRJ003">医疗影像识别标注</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="筛选状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="待打包">待打包</SelectItem>
                <SelectItem value="待交付">待交付</SelectItem>
                <SelectItem value="已交付">已交付</SelectItem>
                <SelectItem value="已驳回">已驳回</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* 打包进度提示 */}
          {isPacking && (
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm font-medium text-blue-900 mb-2">正在打包...</p>
              <Progress value={packingProgress} className="h-2" />
              <p className="text-xs text-blue-700 mt-2">{packingProgress}%</p>
            </div>
          )}

          {/* 交付批次列表 */}
          {filteredBatches.length === 0 ? (
            <div className="text-center py-12">
              <Package className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500 mb-4">暂无交付记录</p>
              <Button variant="outline" onClick={() => setShowCreateDialog(true)}>
                <Plus className="h-4 w-4 mr-2" />
                点击新建批次开始交付流程
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>批次编号</TableHead>
                  <TableHead>关联项目</TableHead>
                  <TableHead>数据量</TableHead>
                  <TableHead>数据范围</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>创建时间</TableHead>
                  <TableHead>交付时间</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBatches.map((batch) => (
                  <TableRow key={batch.id}>
                    <TableCell className="font-medium">{batch.id}</TableCell>
                    <TableCell>
                      <button className="text-blue-600 hover:underline">
                        {batch.project}
                      </button>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{batch.dataCount.toLocaleString()} 条</div>
                        <div className="text-xs text-gray-500">{batch.fileSize}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{batch.range}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(batch.status)}>
                        {batch.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{batch.createTime}</TableCell>
                    <TableCell>{batch.deliveryTime || "-"}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedBatch(batch);
                            setShowDetailDialog(true);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        {batch.status === "待打包" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handlePack(batch)}
                            disabled={isPacking}
                          >
                            <Package className="h-4 w-4" />
                          </Button>
                        )}
                        {batch.status === "待交付" && (
                          <>
                            <Button
                              variant="ghost"
                              size="sm"
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeliver(batch)}
                            >
                              <Send className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                        {(batch.status === "待交付" || batch.status === "已驳回") && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRevoke(batch)}
                          >
                            <Undo2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* 详情对话框 */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>批次详情 - {selectedBatch?.id}</DialogTitle>
          </DialogHeader>
          
          {selectedBatch && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">关联项目</p>
                  <p className="font-medium">{selectedBatch.project}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">数据量</p>
                  <p className="font-medium">{selectedBatch.dataCount.toLocaleString()} 条 ({selectedBatch.fileSize})</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">创建时间</p>
                  <p className="font-medium">{selectedBatch.createTime}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">状态</p>
                  <Badge variant={getStatusColor(selectedBatch.status)}>
                    {selectedBatch.status}
                  </Badge>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">质检报告</h4>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">准确率</span>
                    <span className="font-medium">{selectedBatch.accuracy}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">缺失率</span>
                    <span className="font-medium">{(100 - selectedBatch.accuracy).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">质检通过率</span>
                    <span className="font-medium">{selectedBatch.accuracy - 2}%</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="mt-2">
                  <Download className="h-4 w-4 mr-2" />
                  下载完整报告
                </Button>
              </div>

              <div>
                <h4 className="font-medium mb-3">交付记录</h4>
                <div className="border border-gray-200 rounded-lg divide-y">
                  {selectedBatch.deliveryTime ? (
                    <div className="p-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm font-medium">交付成功</p>
                          <p className="text-xs text-gray-500">接收方: 客户系统</p>
                        </div>
                        <p className="text-sm text-gray-600">{selectedBatch.deliveryTime}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 text-center text-sm text-gray-500">
                      暂无交付记录
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailDialog(false)}>
              关闭
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}