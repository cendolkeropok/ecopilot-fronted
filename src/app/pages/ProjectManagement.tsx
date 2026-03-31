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
import { Textarea } from "../components/ui/textarea";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import { Plus, Search, Edit, Trash2, BarChart3, Eye, Upload } from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Switch } from "../components/ui/switch";
import { Slider } from "../components/ui/slider";
import { useNavigate } from "react-router";

// Mock数据
const mockProjects = [
  {
    id: "PRJ001",
    name: "自动驾驶场景标注",
    createTime: "2026-03-01",
    annotationProgress: 75,
    qcProgress: 60,
    deliveryProgress: 30,
    taskType: "正式",
    dataCount: 10000,
    accuracy: 95.5,
    annotatorCount: 25,
  },
  {
    id: "PRJ002",
    name: "智能客服对话标注",
    createTime: "2026-03-10",
    annotationProgress: 45,
    qcProgress: 20,
    deliveryProgress: 0,
    taskType: "试标",
    dataCount: 5000,
    accuracy: 92.3,
    annotatorCount: 12,
  },
  {
    id: "PRJ003",
    name: "医疗影像识别标注",
    createTime: "2026-03-15",
    annotationProgress: 90,
    qcProgress: 85,
    deliveryProgress: 70,
    taskType: "正式",
    dataCount: 15000,
    accuracy: 98.1,
    annotatorCount: 30,
  },
];

export function ProjectManagement() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState(mockProjects);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  
  // 新项目表单数据
  const [newProject, setNewProject] = useState({
    name: "",
    industry: undefined as string | undefined,
    description: "",
    taskType: "formal",
    autoAnnotation: false,
    confidence: [70],
  });

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || 
      (filterStatus === "ongoing" && project.annotationProgress < 100) ||
      (filterStatus === "completed" && project.annotationProgress === 100);
    return matchesSearch && matchesStatus;
  });

  const handleCreateProject = () => {
    if (!newProject.name || !newProject.industry) {
      toast.error("请填写必填项");
      return;
    }

    // 模拟创建项目
    const project = {
      id: `PRJ${String(projects.length + 1).padStart(3, '0')}`,
      name: newProject.name,
      createTime: new Date().toISOString().split('T')[0],
      annotationProgress: 0,
      qcProgress: 0,
      deliveryProgress: 0,
      taskType: newProject.taskType === 'formal' ? '正式' : '试标',
      dataCount: 0,
      accuracy: 0,
      annotatorCount: 0,
    };

    setProjects([...projects, project]);
    setShowCreateDialog(false);
    setCurrentStep(0);
    setNewProject({
      name: "",
      industry: undefined as string | undefined,
      description: "",
      taskType: "formal",
      autoAnnotation: false,
      confidence: [70],
    });
    toast.success("项目创建成功");
  };

  const handleDeleteProject = () => {
    if (selectedProject) {
      setProjects(projects.filter(p => p.id !== selectedProject.id));
      setShowDeleteDialog(false);
      setSelectedProject(null);
      toast.success("项目删除成功");
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">项目名称 *</Label>
              <Input
                id="name"
                placeholder="请输入项目名称"
                value={newProject.name}
                onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="industry">行业类型 *</Label>
              <Select
                value={newProject.industry}
                onValueChange={(value) => setNewProject({ ...newProject, industry: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="请选择行业类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="autonomous">自动驾驶</SelectItem>
                  <SelectItem value="medical">医疗健康</SelectItem>
                  <SelectItem value="retail">零售电商</SelectItem>
                  <SelectItem value="finance">金融保险</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="taskType">任务类型</Label>
              <Select
                value={newProject.taskType}
                onValueChange={(value) => setNewProject({ ...newProject, taskType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="formal">正式标注</SelectItem>
                  <SelectItem value="trial">试标</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">项目描述</Label>
              <Textarea
                id="description"
                placeholder="请输入项目描述,AI将基于此生成标注配置建议"
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                rows={4}
              />
            </div>
            <div className="space-y-2">
              <Label>工艺文档上传</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">点击或拖拽文件上传</p>
                <p className="text-xs text-gray-400 mt-1">支持 PDF、DOC、DOCX 格式</p>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>数据导入方式</Label>
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-24 flex-col">
                  <Upload className="h-6 w-6 mb-2" />
                  本地上传
                </Button>
                <Button variant="outline" className="h-24 flex-col">
                  <Upload className="h-6 w-6 mb-2" />
                  云端同步
                </Button>
              </div>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <p className="text-sm text-gray-600 mb-2">数据同步进度</p>
              <Progress value={0} className="h-2" />
              <p className="text-xs text-gray-500 mt-2">0 / 0 条数据已导入</p>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <div className="h-5 w-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                  AI
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-900 mb-1">AI 生成标注配置建议</p>
                  <p className="text-xs text-blue-700">
                    基于您的项目描述,AI 已自动生成标注字段配置,您可以在下方进行调整
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label>任务模板</Label>
              <Select defaultValue="custom">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="custom">自定义模板</SelectItem>
                  <SelectItem value="image">图像标注</SelectItem>
                  <SelectItem value="text">文本标注</SelectItem>
                  <SelectItem value="audio">语音标注</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 space-y-3">
              <p className="text-sm font-medium">字段配置 (AI生成)</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm">目标对象类型</span>
                  <Badge variant="secondary">必填</Badge>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm">边界框坐标</span>
                  <Badge variant="secondary">必填</Badge>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm">置信度评分</span>
                  <Badge variant="outline">可选</Badge>
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              <Eye className="h-4 w-4 mr-2" />
              预览标注员视角
            </Button>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>启用自动标注</Label>
              <Switch
                checked={newProject.autoAnnotation}
                onCheckedChange={(checked) =>
                  setNewProject({ ...newProject, autoAnnotation: checked })
                }
              />
            </div>
            {newProject.autoAnnotation && (
              <>
                <div className="space-y-2">
                  <Label>AI 模型选择</Label>
                  <Select defaultValue="v2">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="v1">通用标注模型 v1.0</SelectItem>
                      <SelectItem value="v2">通用标注模型 v2.0</SelectItem>
                      <SelectItem value="custom">自定义模型</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>置信度阈值: {newProject.confidence[0]}%</Label>
                  <Slider
                    value={newProject.confidence}
                    onValueChange={(value) =>
                      setNewProject({ ...newProject, confidence: value })
                    }
                    min={0}
                    max={100}
                    step={5}
                  />
                  <p className="text-xs text-gray-500">
                    低于此置信度的预标注结果将需要人工复核
                  </p>
                </div>
              </>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  const steps = ["基础信息", "数据导入", "标注配置", "智能设置"];

  return (
    <div className="p-6 space-y-6">
      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              总任务量
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {projects.reduce((sum, p) => sum + p.dataCount, 0).toLocaleString()}
            </div>
            <p className="text-xs text-gray-500 mt-1">条数据</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              标注员总数
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.max(...projects.map(p => p.annotatorCount))}
            </div>
            <p className="text-xs text-gray-500 mt-1">名标注员</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              平均准确率
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(projects.reduce((sum, p) => sum + p.accuracy, 0) / projects.length).toFixed(1)}%
            </div>
            <p className="text-xs text-gray-500 mt-1">标注准确率</p>
          </CardContent>
        </Card>
      </div>

      {/* 操作栏 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>项目列表</CardTitle>
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  新增项目
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>创建新项目</DialogTitle>
                  <DialogDescription>
                    按照步骤填写项目信息,AI 将辅助您完成标注配置
                  </DialogDescription>
                </DialogHeader>
                
                {/* 步骤指示器 */}
                <div className="flex items-center justify-between mb-6">
                  {steps.map((step, index) => (
                    <div key={index} className="flex items-center">
                      <div
                        className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          index === currentStep
                            ? "bg-blue-600 text-white"
                            : index < currentStep
                            ? "bg-green-600 text-white"
                            : "bg-gray-200 text-gray-600"
                        }`}
                      >
                        {index + 1}
                      </div>
                      <span className="ml-2 text-sm">{step}</span>
                      {index < steps.length - 1 && (
                        <div className="h-px w-12 bg-gray-300 mx-4" />
                      )}
                    </div>
                  ))}
                </div>

                {renderStepContent()}

                <DialogFooter className="mt-6">
                  {currentStep > 0 && (
                    <Button
                      variant="outline"
                      onClick={() => setCurrentStep(currentStep - 1)}
                    >
                      上一步
                    </Button>
                  )}
                  {currentStep < steps.length - 1 ? (
                    <Button onClick={() => setCurrentStep(currentStep + 1)}>
                      下一步
                    </Button>
                  ) : (
                    <Button onClick={handleCreateProject}>完成创建</Button>
                  )}
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="搜索项目名称..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="ongoing">进行中</SelectItem>
                <SelectItem value="completed">已完成</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* 项目列表 */}
          {filteredProjects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">暂无项目</p>
              <Button variant="outline" onClick={() => setShowCreateDialog(true)}>
                <Plus className="h-4 w-4 mr-2" />
                点击创建第一个项目
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>项目编号</TableHead>
                  <TableHead>项目名称</TableHead>
                  <TableHead>创建时间</TableHead>
                  <TableHead>标注进度</TableHead>
                  <TableHead>质检进度</TableHead>
                  <TableHead>交付进度</TableHead>
                  <TableHead>任务类型</TableHead>
                  <TableHead>数据量</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProjects.map((project) => (
                  <TableRow key={project.id}>
                    <TableCell className="font-medium">{project.id}</TableCell>
                    <TableCell>{project.name}</TableCell>
                    <TableCell>{project.createTime}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={project.annotationProgress} className="h-2" />
                        <span className="text-xs text-gray-500">{project.annotationProgress}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={project.qcProgress} className="h-2" />
                        <span className="text-xs text-gray-500">{project.qcProgress}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={project.deliveryProgress} className="h-2" />
                        <span className="text-xs text-gray-500">{project.deliveryProgress}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={project.taskType === "正式" ? "default" : "secondary"}>
                        {project.taskType}
                      </Badge>
                    </TableCell>
                    <TableCell>{project.dataCount.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigate("/data-analysis")}
                        >
                          <BarChart3 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedProject(project);
                            setShowDeleteDialog(true);
                          }}
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* 删除确认对话框 */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>确认删除</DialogTitle>
            <DialogDescription>
              确定要删除项目 "{selectedProject?.name}" 吗?此操作无法撤销。
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              取消
            </Button>
            <Button variant="destructive" onClick={handleDeleteProject}>
              确认删除
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}