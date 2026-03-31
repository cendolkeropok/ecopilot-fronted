import { useState } from "react";
import { Button } from "../components/ui/button";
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
  DialogFooter,
} from "../components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Progress } from "../components/ui/progress";
import { AlertTriangle, Download, RefreshCw, Settings, Eye, ZoomIn, ZoomOut } from "lucide-react";
import { toast } from "sonner";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { AnnotationViewer } from "../components/AnnotationViewer";

const mockDataPackages = [
  {
    id: "TASK001",
    name: "自动驾驶场景标注-批次1",
    project: "自动驾驶场景标注",
    assignedTo: "张三",
    type: "内部",
    total: 500,
    completed: 120,
    stage: "处理中",
    anomaly: null,
  },
  {
    id: "TASK002",
    name: "智能客服对话标注-批次1",
    project: "智能客服对话标注",
    assignedTo: "李四",
    type: "内部",
    total: 300,
    completed: 85,
    stage: "待流转",
    anomaly: null,
  },
  {
    id: "TASK003",
    name: "医疗影像识别标注-批次1",
    project: "医疗影像识别标注",
    assignedTo: "王五",
    type: "外包",
    total: 400,
    completed: 180,
    stage: "处理中",
    anomaly: "标注时间过短",
  },
  {
    id: "TASK004",
    name: "自动驾驶场景标注-批次2",
    project: "自动驾驶场景标注",
    assignedTo: "赵六",
    type: "外包",
    total: 350,
    completed: 50,
    stage: "处理中",
    anomaly: "长时间无进度",
  },
  {
    id: "TASK005",
    name: "智能客服对话标注-批次2",
    project: "智能客服对话标注",
    assignedTo: "外包一组",
    type: "外包",
    total: 250,
    completed: 200,
    stage: "待修改",
    anomaly: "疑似作弊",
  },
];

const mockCompletedPackages = [
  {
    id: "TASK101",
    name: "自动驾驶场景标注-完成批次1",
    project: "自动驾驶场景标注",
    assignedTo: "张三",
    type: "内部",
    total: 500,
    completed: 500,
    completedDate: "2026-03-20",
    accuracy: 95.5,
  },
  {
    id: "TASK102",
    name: "医疗影像识别标注-完成批次1",
    project: "医疗影像识别标注",
    assignedTo: "李四",
    type: "内部",
    total: 600,
    completed: 600,
    completedDate: "2026-03-19",
    accuracy: 98.2,
  },
];

export function AnnotationMonitoring() {
  const [dataType, setDataType] = useState("annotation");
  const [activeTab, setActiveTab] = useState("ongoing");
  const [filterProject, setFilterProject] = useState("all");
  const [filterAnomaly, setFilterAnomaly] = useState("all");
  const [showConfigDialog, setShowConfigDialog] = useState(false);
  const [showPackageDialog, setShowPackageDialog] = useState(false);
  const [showAnnotationViewer, setShowAnnotationViewer] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  const [selectedAnnotation, setSelectedAnnotation] = useState<any>(null);
  
  const [anomalyConfig, setAnomalyConfig] = useState({
    timeThreshold: 30,
    noProgressThreshold: 2,
    cheatingThreshold: 5,
  });

  const filteredPackages = mockDataPackages.filter((pkg) => {
    const matchesProject = filterProject === "all" || pkg.project === filterProject;
    const matchesAnomaly = filterAnomaly === "all" || 
      (filterAnomaly === "none" && !pkg.anomaly) ||
      (filterAnomaly !== "none" && pkg.anomaly === filterAnomaly);
    return matchesProject && matchesAnomaly;
  });

  const anomalyCount = mockDataPackages.filter(pkg => pkg.anomaly).length;

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "处理中":
        return "default";
      case "待流转":
        return "secondary";
      case "待修改":
        return "destructive";
      default:
        return "outline";
    }
  };

  const getAnomalyColor = (anomaly: string | null) => {
    if (!anomaly) return "";
    return "bg-red-50";
  };

  return (
    <div className="p-6 space-y-6">
      {/* 顶部数据类型切换 */}
      <Card>
        <CardHeader>
          <Tabs value={dataType} onValueChange={setDataType}>
            <TabsList>
              <TabsTrigger value="annotation">标注数据</TabsTrigger>
              <TabsTrigger value="qc">质检数据</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          {/* 统计卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6">
                <div className="text-sm text-gray-600 mb-1">处理中数据包</div>
                <div className="text-2xl font-bold">
                  {mockDataPackages.filter(p => p.stage === "处理中").length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-sm text-gray-600 mb-1">待流转数据包</div>
                <div className="text-2xl font-bold">
                  {mockDataPackages.filter(p => p.stage === "待流转").length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-sm text-gray-600 mb-1">待修改数据包</div>
                <div className="text-2xl font-bold">
                  {mockDataPackages.filter(p => p.stage === "待修改").length}
                </div>
              </CardContent>
            </Card>
            <Card className="border-red-200 bg-red-50">
              <CardContent className="pt-6">
                <div className="text-sm text-red-600 mb-1 flex items-center gap-1">
                  <AlertTriangle className="h-4 w-4" />
                  异常数据包
                </div>
                <div className="text-2xl font-bold text-red-600">
                  {anomalyCount}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 筛选栏 */}
          <div className="flex items-center gap-4 mb-4">
            <Select value={filterProject} onValueChange={setFilterProject}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="筛选项目" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部项目</SelectItem>
                <SelectItem value="自动驾驶场景标注">自动驾驶场景标注</SelectItem>
                <SelectItem value="智能客服对话标注">智能客服对话标注</SelectItem>
                <SelectItem value="医疗影像识别标注">医疗影像识别标注</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterAnomaly} onValueChange={setFilterAnomaly}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="AI异常筛选" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部数据</SelectItem>
                <SelectItem value="none">无异常</SelectItem>
                <SelectItem value="标注时间过短">标注时间过短</SelectItem>
                <SelectItem value="长时间无进度">长时间无进度</SelectItem>
                <SelectItem value="疑似作弊">疑似作弊</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              刷新
            </Button>

            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              导出
            </Button>

            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowConfigDialog(true)}
            >
              <Settings className="h-4 w-4 mr-2" />
              异常规则配置
            </Button>
          </div>

          {/* 标签页 */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="ongoing">正在{dataType === "annotation" ? "标注" : "质检"}的数据包</TabsTrigger>
              <TabsTrigger value="completed">{dataType === "annotation" ? "标注" : "质检"}完且未交付的数据包</TabsTrigger>
            </TabsList>

            <TabsContent value="ongoing" className="mt-4">
              {filteredPackages.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">暂无对应数据包</p>
                  <p className="text-sm text-gray-400 mt-2">可前往任务分配管理创建任务</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>任务编号</TableHead>
                      <TableHead>任务名称</TableHead>
                      <TableHead>关联项目</TableHead>
                      <TableHead>分组/标注员</TableHead>
                      <TableHead>人员类型</TableHead>
                      <TableHead>状态</TableHead>
                      <TableHead>阶段</TableHead>
                      <TableHead>AI异常提示</TableHead>
                      <TableHead>操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPackages.map((pkg) => (
                      <TableRow key={pkg.id} className={getAnomalyColor(pkg.anomaly)}>
                        <TableCell className="font-medium">{pkg.id}</TableCell>
                        <TableCell>{pkg.name}</TableCell>
                        <TableCell>
                          <button className="text-blue-600 hover:underline">
                            {pkg.project}
                          </button>
                        </TableCell>
                        <TableCell>{pkg.assignedTo}</TableCell>
                        <TableCell>
                          <Badge variant={pkg.type === "内部" ? "default" : "secondary"}>
                            {pkg.type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1 min-w-[120px]">
                            <div className="flex justify-between text-xs">
                              <span>{pkg.completed}/{pkg.total}</span>
                              <span>{Math.round((pkg.completed / pkg.total) * 100)}%</span>
                            </div>
                            <Progress 
                              value={(pkg.completed / pkg.total) * 100} 
                              className="h-2" 
                            />
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStageColor(pkg.stage)}>
                            {pkg.stage}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {pkg.anomaly ? (
                            <div className="flex items-center gap-2 text-red-600">
                              <AlertTriangle className="h-4 w-4" />
                              <span className="text-sm font-medium">{pkg.anomaly}</span>
                            </div>
                          ) : (
                            <span className="text-gray-400 text-sm">无异常</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedPackage(pkg);
                              setShowPackageDialog(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </TabsContent>

            <TabsContent value="completed" className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>任务编号</TableHead>
                    <TableHead>任务名称</TableHead>
                    <TableHead>关联项目</TableHead>
                    <TableHead>标注员</TableHead>
                    <TableHead>数据量</TableHead>
                    <TableHead>完成时间</TableHead>
                    <TableHead>准确率</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockCompletedPackages.map((pkg) => (
                    <TableRow key={pkg.id}>
                      <TableCell className="font-medium">{pkg.id}</TableCell>
                      <TableCell>{pkg.name}</TableCell>
                      <TableCell>{pkg.project}</TableCell>
                      <TableCell>{pkg.assignedTo}</TableCell>
                      <TableCell>{pkg.total.toLocaleString()} 条</TableCell>
                      <TableCell>{pkg.completedDate}</TableCell>
                      <TableCell>
                        <span className="font-medium text-green-600">{pkg.accuracy}%</span>
                      </TableCell>
                      <TableCell>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => {
                            setSelectedPackage({
                              ...pkg,
                              completed: pkg.total,
                              stage: "已完成",
                              anomaly: null,
                            });
                            setShowPackageDialog(true);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* 异常规则配置对话框 */}
      <Dialog open={showConfigDialog} onOpenChange={setShowConfigDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>AI异常规则配置</DialogTitle>
            <DialogDescription>
              调整AI异常监测的判定阈值,配置后实时生效
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>标注时间过短阈值</Label>
              <div className="flex items-center gap-4">
                <Input
                  type="number"
                  value={anomalyConfig.timeThreshold}
                  onChange={(e) => setAnomalyConfig({
                    ...anomalyConfig,
                    timeThreshold: parseInt(e.target.value)
                  })}
                  className="w-24"
                />
                <span className="text-sm text-gray-600">%</span>
                <span className="text-xs text-gray-500">
                  (低于平均标注时间的百分比)
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Label>长时间无进度阈值</Label>
              <div className="flex items-center gap-4">
                <Input
                  type="number"
                  value={anomalyConfig.noProgressThreshold}
                  onChange={(e) => setAnomalyConfig({
                    ...anomalyConfig,
                    noProgressThreshold: parseInt(e.target.value)
                  })}
                  className="w-24"
                />
                <span className="text-sm text-gray-600">小时</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label>疑似作弊判定规则</Label>
              <div className="flex items-center gap-4">
                <Input
                  type="number"
                  value={anomalyConfig.cheatingThreshold}
                  onChange={(e) => setAnomalyConfig({
                    ...anomalyConfig,
                    cheatingThreshold: parseInt(e.target.value)
                  })}
                  className="w-24"
                />
                <span className="text-sm text-gray-600">连续异常数据条数</span>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfigDialog(false)}>
              取消
            </Button>
            <Button onClick={() => {
              setShowConfigDialog(false);
              toast.success("配置已保存并生效");
            }}>
              保存配置
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 数据包详情对话框 */}
      <Dialog open={showPackageDialog} onOpenChange={setShowPackageDialog}>
        <DialogContent className="max-w-[95vw] sm:max-w-[95vw] max-h-[95vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>数据包详情 - {selectedPackage?.id}</DialogTitle>
            <DialogDescription>
              查看该数据包的详细信息和标注数据
            </DialogDescription>
          </DialogHeader>

          {selectedPackage && (
            <div className="space-y-4">
              {/* 基本信息 */}
              <Card>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">任务名称</p>
                      <p className="font-medium">{selectedPackage.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">关联项目</p>
                      <p className="font-medium">{selectedPackage.project}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">标注员/分组</p>
                      <p className="font-medium">{selectedPackage.assignedTo}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">人员类型</p>
                      <Badge variant={selectedPackage.type === "内部" ? "default" : "secondary"}>
                        {selectedPackage.type}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">数据总量</p>
                      <p className="font-medium">{selectedPackage.total} 条</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">已完成量</p>
                      <p className="font-medium">{selectedPackage.completed} 条</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Tabs defaultValue="data">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="data">标注数据</TabsTrigger>
                  <TabsTrigger value="anomaly">
                    异常数据
                    {selectedPackage.anomaly && (
                      <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 flex items-center justify-center">
                        !
                      </Badge>
                    )}
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="data" className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600">
                      已完成数据: {selectedPackage.completed} 条
                    </p>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      导出全部
                    </Button>
                  </div>
                  
                  {/* 标注数据列表 */}
                  <div className="border rounded-lg divide-y max-h-[400px] overflow-y-auto">
                    {Array.from({ length: Math.min(selectedPackage.completed, 10) }).map((_, i) => (
                      <div key={i} className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-sm font-medium">
                                数据 ID: {selectedPackage.id}-{String(i + 1).padStart(4, '0')}
                              </span>
                              <Badge variant="outline" className="text-xs">
                                {dataType === "annotation" ? "已标注" : "已质检"}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div>
                                <span className="text-gray-500">标注耗时: </span>
                                <span className="font-medium">{Math.floor(Math.random() * 60) + 20} 秒</span>
                              </div>
                              <div>
                                <span className="text-gray-500">提交时间: </span>
                                <span className="font-medium">2026-03-{String(20 + Math.floor(i / 10)).padStart(2, '0')} {String(Math.floor(Math.random() * 24)).padStart(2, '0')}:{String(Math.floor(Math.random() * 60)).padStart(2, '0')}</span>
                              </div>
                              <div>
                                <span className="text-gray-500">标注类型: </span>
                                <span className="font-medium">
                                  {i % 3 === 0 ? '边界框标注' : i % 3 === 1 ? '分类标注' : '关键点标注'}
                                </span>
                              </div>
                              <div>
                                <span className="text-gray-500">置信度: </span>
                                <span className="font-medium text-green-600">
                                  {(Math.random() * 20 + 80).toFixed(1)}%
                                </span>
                              </div>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm" onClick={() => {
                            setSelectedAnnotation({
                              id: `${selectedPackage.id}-${String(i + 1).padStart(4, '0')}`,
                              category: i % 3 === 0 ? '车辆' : i % 3 === 1 ? '行人' : '交通标志',
                              bbox: [120 + i * 10, 200 + i * 5, 300 + i * 15, 400 + i * 10],
                              confidence: Math.random() * 20 + 80
                            });
                            setShowAnnotationViewer(true);
                          }}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="text-xs text-gray-500 bg-gray-100 rounded p-2 mt-2">
                          标注结果: {JSON.stringify({
                            category: i % 3 === 0 ? '车辆' : i % 3 === 1 ? '行人' : '通标志',
                            bbox: [120 + i * 10, 200 + i * 5, 300 + i * 15, 400 + i * 10],
                            confidence: (Math.random() * 20 + 80).toFixed(2)
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  {selectedPackage.completed > 10 && (
                    <p className="text-xs text-center text-gray-500 mt-2">
                      仅显示前 10 条数据，共 {selectedPackage.completed} 条
                    </p>
                  )}
                </TabsContent>

                <TabsContent value="anomaly" className="space-y-3">
                  {selectedPackage.anomaly ? (
                    <>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="h-5 w-5 text-red-600" />
                          <p className="text-sm text-red-600 font-medium">
                            检测到异常: {selectedPackage.anomaly}
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          导出异常数据
                        </Button>
                      </div>
                      
                      {/* 异常数据详细列表 */}
                      <div className="border border-red-200 rounded-lg divide-y max-h-[400px] overflow-y-auto">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <div key={i} className="p-4 hover:bg-red-50 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="text-sm font-medium">
                                    数据 ID: {selectedPackage.id}-{String(i * 100).padStart(4, '0')}
                                  </span>
                                  <Badge variant="destructive">{selectedPackage.anomaly}</Badge>
                                </div>
                                <div className="space-y-1 text-sm">
                                  <div>
                                    <span className="text-gray-500">异常原因: </span>
                                    <span className="text-red-600 font-medium">
                                      {selectedPackage.anomaly === "标注时间过短" 
                                        ? `标注耗时 ${5 + i * 2} 秒，低于平均耗时 30 秒的 ${Math.round((5 + i * 2) / 30 * 100)}%`
                                        : selectedPackage.anomaly === "长时间无进度"
                                        ? `已 ${i + 2} 小时未提交新数据`
                                        : `连续 ${i + 4} 条数据标注结果完全相同`
                                      }
                                    </span>
                                  </div>
                                  <div>
                                    <span className="text-gray-500">提交时间: </span>
                                    <span className="font-medium">
                                      2026-03-{String(18 + Math.floor(i / 2)).padStart(2, '0')} {String(8 + i * 2).padStart(2, '0')}:{String(15 * i).padStart(2, '0')}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="text-gray-500">AI建议: </span>
                                    <span className="font-medium text-orange-600">
                                      {selectedPackage.anomaly === "疑似作弊" ? "建议人工复核，可能存在质量问题" : "建议关注该标注员的工作状态"}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </div>
                            <div className="text-xs text-gray-600 bg-red-50 border border-red-200 rounded p-2 mt-2">
                              标注内容: {JSON.stringify({
                                category: '车辆',
                                bbox: [100, 200, 300, 400],
                                time: `${5 + i * 2}s`
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                        <p className="text-sm text-orange-800">
                          💡 提示: 检测到 5 条异常数据，建议及时与标注员沟通并进行复核
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-12">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-3">
                        <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-sm text-gray-600">未检测到异常数据</p>
                      <p className="text-xs text-gray-500 mt-1">该数据包质量良好</p>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPackageDialog(false)}>
              关闭
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 标注查看器 */}
      <Dialog open={showAnnotationViewer} onOpenChange={setShowAnnotationViewer}>
        <DialogContent className="max-w-[95vw] sm:max-w-[95vw] max-h-[95vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>标注查看器 - {selectedAnnotation?.id}</DialogTitle>
            <DialogDescription>
              查看标注数据的详细信息和可视化界面
            </DialogDescription>
          </DialogHeader>

          {selectedAnnotation && (
            <AnnotationViewer
              dataId={selectedAnnotation.id}
              category={selectedAnnotation.category}
              bbox={selectedAnnotation.bbox}
              confidence={selectedAnnotation.confidence}
            />
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAnnotationViewer(false)}>
              关闭
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}