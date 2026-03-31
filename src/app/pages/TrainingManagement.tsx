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
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Progress } from "../components/ui/progress";
import { Switch } from "../components/ui/switch";
import { 
  Plus, 
  Edit, 
  Eye, 
  Bell, 
  BookOpen, 
  GraduationCap, 
  Users, 
  BarChart3,
  Download,
  CheckCircle2,
  XCircle,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner";

// Mock 数据
const mockTrainings = [
  {
    id: "TR001",
    name: "新人标注培训 - 基础操作",
    materials: ["KB004", "KB001"],
    targetAudience: "内部",
    targetGroup: "内部一组",
    project: "自动驾驶场景标注",
    requireExam: true,
    status: "进行中",
    startDate: "2026-03-20",
    endDate: "2026-03-30",
    participantCount: 12,
    completedCount: 8,
    examPassCount: 7,
    avgScore: 85.5,
  },
  {
    id: "TR002",
    name: "自动驾驶场景标注实战",
    materials: ["KB005"],
    targetAudience: "全部",
    targetGroup: "全部",
    project: "自动驾驶场景标注",
    requireExam: false,
    status: "已结束",
    startDate: "2026-03-10",
    endDate: "2026-03-18",
    participantCount: 25,
    completedCount: 25,
    examPassCount: 0,
    avgScore: 0,
  },
  {
    id: "TR003",
    name: "质检标准培训",
    materials: ["KB002"],
    targetAudience: "外包",
    targetGroup: "外包一组",
    project: "全部项目",
    requireExam: true,
    status: "未开始",
    startDate: "2026-03-25",
    endDate: "2026-04-05",
    participantCount: 8,
    completedCount: 0,
    examPassCount: 0,
    avgScore: 0,
  },
];

const mockLearningProgress = [
  {
    trainingId: "TR001",
    trainingName: "新人标注培训 - 基础操作",
    userName: "张三",
    userGroup: "内部一组",
    userType: "内部",
    progress: 100,
    status: "已完成",
    lastStudyTime: "2026-03-22 15:30",
    examScore: 88,
    examStatus: "通过",
  },
  {
    trainingId: "TR001",
    trainingName: "新人标注培训 - 基础操作",
    userName: "李四",
    userGroup: "内部一组",
    userType: "内部",
    progress: 60,
    status: "学习中",
    lastStudyTime: "2026-03-23 10:15",
    examScore: null,
    examStatus: "未考试",
  },
  {
    trainingId: "TR001",
    trainingName: "新人标注培训 - 基础操作",
    userName: "王五",
    userGroup: "内部一组",
    userType: "内部",
    progress: 100,
    status: "已完成",
    lastStudyTime: "2026-03-21 18:20",
    examScore: 58,
    examStatus: "不及格",
  },
  {
    trainingId: "TR001",
    trainingName: "新人标注培训 - 基础操作",
    userName: "赵六",
    userGroup: "内部一组",
    userType: "内部",
    progress: 0,
    status: "未开始",
    lastStudyTime: "-",
    examScore: null,
    examStatus: "未考试",
  },
];

const mockUserArchives = [
  {
    userId: "U001",
    userName: "张三",
    userGroup: "内部一组",
    userType: "内部",
    completedTrainings: 5,
    totalTrainings: 6,
    avgScore: 87.5,
    qualifications: ["基础标注", "高级标注", "质检员"],
    skillLevel: "高级",
    priority: "优先",
  },
  {
    userId: "U002",
    userName: "李四",
    userGroup: "内部一组",
    userType: "内部",
    completedTrainings: 4,
    totalTrainings: 6,
    avgScore: 82.3,
    qualifications: ["基础标注", "质检员"],
    skillLevel: "中级",
    priority: "普通",
  },
];

export function TrainingManagement() {
  const [activeTab, setActiveTab] = useState("list");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showProgressDialog, setShowProgressDialog] = useState(false);
  const [showExamDialog, setShowExamDialog] = useState(false);
  const [showArchiveDialog, setShowArchiveDialog] = useState(false);
  const [selectedTraining, setSelectedTraining] = useState<any>(null);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  
  const [newTraining, setNewTraining] = useState({
    name: "",
    targetAudience: "internal" as string,
    targetGroup: undefined as string | undefined,
    project: undefined as string | undefined,
    requireExam: false,
    materials: [] as string[],
  });

  const handleCreateTraining = () => {
    if (!newTraining.name || !newTraining.project) {
      toast.error("请填写必填项");
      return;
    }
    toast.success("培训创建成功");
    setShowCreateDialog(false);
    setNewTraining({
      name: "",
      targetAudience: "internal",
      targetGroup: undefined,
      project: undefined,
      requireExam: false,
      materials: [],
    });
  };

  const handleRemindUsers = (training: any) => {
    const uncompleted = training.participantCount - training.completedCount;
    toast.success(`已向 ${uncompleted} 名未完成学员发送提醒`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "进行中":
        return "default";
      case "已结束":
        return "secondary";
      case "未开始":
        return "outline";
      default:
        return "outline";
    }
  };

  const getExamStatusColor = (status: string) => {
    switch (status) {
      case "通过":
        return "text-green-600";
      case "不及格":
        return "text-red-600";
      default:
        return "text-gray-500";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="list">
            <BookOpen className="h-4 w-4 mr-2" />
            培训列表
          </TabsTrigger>
          <TabsTrigger value="progress">
            <Users className="h-4 w-4 mr-2" />
            学习进度
          </TabsTrigger>
          <TabsTrigger value="exam">
            <GraduationCap className="h-4 w-4 mr-2" />
            考试管理
          </TabsTrigger>
          <TabsTrigger value="archive">
            <Eye className="h-4 w-4 mr-2" />
            人员档案
          </TabsTrigger>
          <TabsTrigger value="stats">
            <BarChart3 className="h-4 w-4 mr-2" />
            统计看板
          </TabsTrigger>
        </TabsList>

        {/* 培训列表 */}
        <TabsContent value="list" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>培训管理</CardTitle>
                <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      创建培训
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>创建新培训</DialogTitle>
                      <DialogDescription>
                        从知识库选择培训材料，设置培训参数
                      </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>培训名称 *</Label>
                        <Input
                          placeholder="请输入培训名称"
                          value={newTraining.name}
                          onChange={(e) => setNewTraining({ ...newTraining, name: e.target.value })}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>适用人群 *</Label>
                          <Select
                            value={newTraining.targetAudience}
                            onValueChange={(value) => setNewTraining({ ...newTraining, targetAudience: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">全部</SelectItem>
                              <SelectItem value="internal">内部人员</SelectItem>
                              <SelectItem value="external">外包人员</SelectItem>
                              <SelectItem value="group">指定分组</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {newTraining.targetAudience === "group" && (
                          <div className="space-y-2">
                            <Label>选择分组</Label>
                            <Select
                              value={newTraining.targetGroup}
                              onValueChange={(value) => setNewTraining({ ...newTraining, targetGroup: value })}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="请选择分组" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="internal1">内部一组</SelectItem>
                                <SelectItem value="external1">外包一组</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label>关联项目 *</Label>
                        <Select
                          value={newTraining.project}
                          onValueChange={(value) => setNewTraining({ ...newTraining, project: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="请选择关联项目" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">全部项目</SelectItem>
                            <SelectItem value="auto">自动驾驶场景标注</SelectItem>
                            <SelectItem value="medical">医疗影像识别标注</SelectItem>
                            <SelectItem value="customer">智能客服对话标注</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>选择培训材料（从知识库）</Label>
                        <div className="border rounded-lg p-4 space-y-2 max-h-[200px] overflow-y-auto">
                          {[
                            { id: "KB004", title: "新人标注培训视频 - 基础操作", type: "培训视频" },
                            { id: "KB005", title: "自动驾驶场景标注实战教学", type: "培训视频" },
                            { id: "KB001", title: "自动驾驶标注规范 v2.0", type: "标注规范" },
                            { id: "KB002", title: "质检流程与标准", type: "工艺文档" },
                          ].map((item) => (
                            <label key={item.id} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer">
                              <input
                                type="checkbox"
                                className="rounded"
                                checked={newTraining.materials.includes(item.id)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setNewTraining({
                                      ...newTraining,
                                      materials: [...newTraining.materials, item.id],
                                    });
                                  } else {
                                    setNewTraining({
                                      ...newTraining,
                                      materials: newTraining.materials.filter(m => m !== item.id),
                                    });
                                  }
                                }}
                              />
                              <div className="flex-1">
                                <p className="text-sm font-medium">{item.title}</p>
                                <Badge variant="outline" className="text-xs">{item.type}</Badge>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <Label>是否需要考试</Label>
                          <p className="text-xs text-gray-500">考试通过才算培训完成</p>
                        </div>
                        <Switch
                          checked={newTraining.requireExam}
                          onCheckedChange={(checked) => setNewTraining({ ...newTraining, requireExam: checked })}
                        />
                      </div>

                      {newTraining.requireExam && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <p className="text-sm text-blue-800">
                            💡 提示：考试题库将从知识库中自动生成，及格分数为 60 分
                          </p>
                        </div>
                      )}
                    </div>

                    <DialogFooter>
                      <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                        取消
                      </Button>
                      <Button onClick={handleCreateTraining}>
                        创建培训
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <Select>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="培训状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部状态</SelectItem>
                    <SelectItem value="ongoing">进行中</SelectItem>
                    <SelectItem value="finished">已结束</SelectItem>
                    <SelectItem value="pending">未开始</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="关联项目" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部项目</SelectItem>
                    <SelectItem value="auto">自动驾驶</SelectItem>
                    <SelectItem value="medical">医疗影像</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>培训编号</TableHead>
                    <TableHead>培训名称</TableHead>
                    <TableHead>适用人群</TableHead>
                    <TableHead>关联项目</TableHead>
                    <TableHead>培训时间</TableHead>
                    <TableHead>参与人数</TableHead>
                    <TableHead>完成率</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockTrainings.map((training) => (
                    <TableRow key={training.id}>
                      <TableCell className="font-medium">{training.id}</TableCell>
                      <TableCell>{training.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{training.targetAudience}</Badge>
                      </TableCell>
                      <TableCell>{training.project}</TableCell>
                      <TableCell className="text-sm">
                        {training.startDate} ~ {training.endDate}
                      </TableCell>
                      <TableCell>{training.participantCount} 人</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress 
                            value={(training.completedCount / training.participantCount) * 100} 
                            className="w-20 h-2"
                          />
                          <span className="text-sm">
                            {Math.round((training.completedCount / training.participantCount) * 100)}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(training.status)}>
                          {training.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedTraining(training);
                              setShowProgressDialog(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          {training.status === "进行中" && training.completedCount < training.participantCount && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemindUsers(training)}
                            >
                              <Bell className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 学习进度 */}
        <TabsContent value="progress" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>学习进度管理</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <Select>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="选择培训" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockTrainings.map((t) => (
                      <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="完成状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部状态</SelectItem>
                    <SelectItem value="completed">已完成</SelectItem>
                    <SelectItem value="learning">学习中</SelectItem>
                    <SelectItem value="pending">未开始</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="人员类型" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部人员</SelectItem>
                    <SelectItem value="internal">内部</SelectItem>
                    <SelectItem value="external">外包</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" size="sm">
                  <Bell className="h-4 w-4 mr-2" />
                  一键提醒未学人员
                </Button>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>培训名称</TableHead>
                    <TableHead>学员姓名</TableHead>
                    <TableHead>所属分组</TableHead>
                    <TableHead>人员类型</TableHead>
                    <TableHead>学习进度</TableHead>
                    <TableHead>完成状态</TableHead>
                    <TableHead>最后学习时间</TableHead>
                    <TableHead>考试成绩</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockLearningProgress.map((progress, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{progress.trainingName}</TableCell>
                      <TableCell>{progress.userName}</TableCell>
                      <TableCell>{progress.userGroup}</TableCell>
                      <TableCell>
                        <Badge variant={progress.userType === "内部" ? "default" : "secondary"}>
                          {progress.userType}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={progress.progress} className="w-24 h-2" />
                          <span className="text-sm">{progress.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {progress.status === "已完成" ? (
                            <CheckCircle2 className="h-4 w-4 text-green-600" />
                          ) : progress.status === "学习中" ? (
                            <AlertCircle className="h-4 w-4 text-yellow-600" />
                          ) : (
                            <XCircle className="h-4 w-4 text-gray-400" />
                          )}
                          <span className="text-sm">{progress.status}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{progress.lastStudyTime}</TableCell>
                      <TableCell>
                        {progress.examScore !== null ? (
                          <span className={getExamStatusColor(progress.examStatus)}>
                            {progress.examScore}分 ({progress.examStatus})
                          </span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 考试管理 */}
        <TabsContent value="exam" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>考试 / 考核管理</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>培训名称</TableHead>
                    <TableHead>考试人数</TableHead>
                    <TableHead>及格人数</TableHead>
                    <TableHead>及格率</TableHead>
                    <TableHead>平均分</TableHead>
                    <TableHead>最高分</TableHead>
                    <TableHead>最低分</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockTrainings.filter(t => t.requireExam).map((training) => {
                    const examCount = training.completedCount;
                    const passCount = training.examPassCount;
                    const passRate = examCount > 0 ? (passCount / examCount) * 100 : 0;

                    return (
                      <TableRow key={training.id}>
                        <TableCell className="font-medium">{training.name}</TableCell>
                        <TableCell>{examCount} 人</TableCell>
                        <TableCell className="text-green-600 font-medium">{passCount} 人</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={passRate} className="w-20 h-2" />
                            <span className="text-sm">{passRate.toFixed(0)}%</span>
                          </div>
                        </TableCell>
                        <TableCell>{training.avgScore > 0 ? training.avgScore.toFixed(1) : "-"}</TableCell>
                        <TableCell>92</TableCell>
                        <TableCell className="text-red-600">58</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedTraining(training);
                                setShowExamDialog(true);
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 人员档案 */}
        <TabsContent value="archive" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>人员培训档案</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <Input placeholder="搜索学员姓名..." className="w-[200px]" />
                <Select>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="技能等级" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部等级</SelectItem>
                    <SelectItem value="senior">高级</SelectItem>
                    <SelectItem value="medium">中级</SelectItem>
                    <SelectItem value="junior">初级</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>学员姓名</TableHead>
                    <TableHead>所属分组</TableHead>
                    <TableHead>人员类型</TableHead>
                    <TableHead>完成培训</TableHead>
                    <TableHead>平均分数</TableHead>
                    <TableHead>获得资质</TableHead>
                    <TableHead>技能等级</TableHead>
                    <TableHead>派单优先级</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockUserArchives.map((user) => (
                    <TableRow key={user.userId}>
                      <TableCell className="font-medium">{user.userName}</TableCell>
                      <TableCell>{user.userGroup}</TableCell>
                      <TableCell>
                        <Badge variant={user.userType === "内部" ? "default" : "secondary"}>
                          {user.userType}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress 
                            value={(user.completedTrainings / user.totalTrainings) * 100} 
                            className="w-20 h-2"
                          />
                          <span className="text-sm">
                            {user.completedTrainings}/{user.totalTrainings}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-green-600 font-medium">
                        {user.avgScore.toFixed(1)} 分
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {user.qualifications.slice(0, 2).map((qual, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {qual}
                            </Badge>
                          ))}
                          {user.qualifications.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{user.qualifications.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          user.skillLevel === "高级" ? "default" : 
                          user.skillLevel === "中级" ? "secondary" : "outline"
                        }>
                          {user.skillLevel}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.priority === "优先" ? "default" : "outline"}>
                          {user.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedUser(user);
                            setShowArchiveDialog(true);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 统计看板 */}
        <TabsContent value="stats" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">
                  总培训数
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockTrainings.length}</div>
                <p className="text-xs text-gray-500 mt-1">
                  进行中: {mockTrainings.filter(t => t.status === "进行中").length}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">
                  总参与人次
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {mockTrainings.reduce((sum, t) => sum + t.participantCount, 0)}
                </div>
                <p className="text-xs text-gray-500 mt-1">累计学习人次</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">
                  平均完成率
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {(mockTrainings.reduce((sum, t) => sum + (t.completedCount / t.participantCount), 0) / mockTrainings.length * 100).toFixed(1)}%
                </div>
                <p className="text-xs text-gray-500 mt-1">整体学习完成情况</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">
                  考试通过率
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  {(() => {
                    const examTrainings = mockTrainings.filter(t => t.requireExam && t.completedCount > 0);
                    const totalExamCount = examTrainings.reduce((sum, t) => sum + t.completedCount, 0);
                    const totalPassCount = examTrainings.reduce((sum, t) => sum + t.examPassCount, 0);
                    return totalExamCount > 0 ? ((totalPassCount / totalExamCount) * 100).toFixed(1) : 0;
                  })()}%
                </div>
                <p className="text-xs text-gray-500 mt-1">所有考试平均通过率</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>培训完成趋势</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-gray-400">
                <p>培训完成趋势图表</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* 学习进度详情对话框 */}
      <Dialog open={showProgressDialog} onOpenChange={setShowProgressDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>学习进度详情 - {selectedTraining?.name}</DialogTitle>
          </DialogHeader>

          {selectedTraining && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-sm text-gray-600 mb-1">参与人数</div>
                    <div className="text-2xl font-bold">{selectedTraining.participantCount}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-sm text-gray-600 mb-1">已完成</div>
                    <div className="text-2xl font-bold text-green-600">{selectedTraining.completedCount}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-sm text-gray-600 mb-1">完成率</div>
                    <div className="text-2xl font-bold">
                      {Math.round((selectedTraining.completedCount / selectedTraining.participantCount) * 100)}%
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-3">学习明细</h4>
                <div className="space-y-2 max-h-[300px] overflow-y-auto">
                  {mockLearningProgress
                    .filter(p => p.trainingId === selectedTraining.id)
                    .map((progress, i) => (
                      <div key={i} className="flex items-center justify-between p-2 border rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{progress.userName}</p>
                          <p className="text-xs text-gray-500">{progress.userGroup}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-32">
                            <Progress value={progress.progress} className="h-2" />
                          </div>
                          <span className="text-sm w-16">{progress.progress}%</span>
                          <Badge variant={
                            progress.status === "已完成" ? "default" :
                            progress.status === "学习中" ? "secondary" : "outline"
                          }>
                            {progress.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowProgressDialog(false)}>
              关闭
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 考试详情对话框 */}
      <Dialog open={showExamDialog} onOpenChange={setShowExamDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>考试详情 - {selectedTraining?.name}</DialogTitle>
          </DialogHeader>

          {selectedTraining && (
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-sm text-gray-600 mb-1">考试人数</div>
                    <div className="text-xl font-bold">{selectedTraining.completedCount}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-sm text-gray-600 mb-1">及格人数</div>
                    <div className="text-xl font-bold text-green-600">{selectedTraining.examPassCount}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-sm text-gray-600 mb-1">不及格</div>
                    <div className="text-xl font-bold text-red-600">
                      {selectedTraining.completedCount - selectedTraining.examPassCount}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-sm text-gray-600 mb-1">平均分</div>
                    <div className="text-xl font-bold">{selectedTraining.avgScore.toFixed(1)}</div>
                  </CardContent>
                </Card>
              </div>

              <Tabs defaultValue="fail">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="fail">不及格名单</TabsTrigger>
                  <TabsTrigger value="all">全部成绩</TabsTrigger>
                </TabsList>

                <TabsContent value="fail" className="space-y-3">
                  <div className="border rounded-lg divide-y">
                    {mockLearningProgress
                      .filter(p => p.examStatus === "不及格")
                      .map((progress, i) => (
                        <div key={i} className="p-3 flex items-center justify-between">
                          <div>
                            <p className="font-medium">{progress.userName}</p>
                            <p className="text-xs text-gray-500">{progress.userGroup}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-red-600 font-medium">{progress.examScore} 分</span>
                            <Button variant="outline" size="sm">
                              安排补考
                            </Button>
                          </div>
                        </div>
                      ))}
                  </div>
                </TabsContent>

                <TabsContent value="all" className="space-y-3">
                  <div className="border rounded-lg divide-y max-h-[300px] overflow-y-auto">
                    {mockLearningProgress
                      .filter(p => p.examScore !== null)
                      .map((progress, i) => (
                        <div key={i} className="p-3 flex items-center justify-between">
                          <div>
                            <p className="font-medium">{progress.userName}</p>
                            <p className="text-xs text-gray-500">{progress.userGroup}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`font-medium ${progress.examStatus === "通过" ? "text-green-600" : "text-red-600"}`}>
                              {progress.examScore} 分
                            </span>
                            <Badge variant={progress.examStatus === "通过" ? "default" : "destructive"}>
                              {progress.examStatus}
                            </Badge>
                          </div>
                        </div>
                      ))}
                  </div>
                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    导出全部成绩
                  </Button>
                </TabsContent>
              </Tabs>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowExamDialog(false)}>
              关闭
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 人员档案详情对话框 */}
      <Dialog open={showArchiveDialog} onOpenChange={setShowArchiveDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>培训档案 - {selectedUser?.userName}</DialogTitle>
          </DialogHeader>

          {selectedUser && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">所属分组</p>
                  <p className="font-medium">{selectedUser.userGroup}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">人员类型</p>
                  <Badge variant={selectedUser.userType === "内部" ? "default" : "secondary"}>
                    {selectedUser.userType}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600">技能等级</p>
                  <Badge>{selectedUser.skillLevel}</Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600">派单优先级</p>
                  <Badge variant={selectedUser.priority === "优先" ? "default" : "outline"}>
                    {selectedUser.priority}
                  </Badge>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">获得资质</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedUser.qualifications.map((qual, i) => (
                    <Badge key={i} variant="outline">{qual}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">培训完成情况</h4>
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">完成进度</span>
                    <span className="text-sm font-medium">
                      {selectedUser.completedTrainings} / {selectedUser.totalTrainings}
                    </span>
                  </div>
                  <Progress 
                    value={(selectedUser.completedTrainings / selectedUser.totalTrainings) * 100}
                    className="h-2"
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    平均成绩: {selectedUser.avgScore.toFixed(1)} 分
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">培训历史记录</h4>
                <div className="border rounded-lg divide-y max-h-[200px] overflow-y-auto">
                  {[
                    { name: "新人标注培训 - 基础操作", date: "2026-03-22", score: 88, status: "已完成" },
                    { name: "自动驾驶场景标注实战", date: "2026-03-18", score: 92, status: "已完成" },
                    { name: "质检标准培训", date: "-", score: null, status: "未开始" },
                  ].map((record, i) => (
                    <div key={i} className="p-3 flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-sm">{record.name}</p>
                        <p className="text-xs text-gray-500">{record.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        {record.score !== null && (
                          <span className="text-sm font-medium text-green-600">{record.score} 分</span>
                        )}
                        <Badge variant={
                          record.status === "已完成" ? "default" : "outline"
                        }>
                          {record.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowArchiveDialog(false)}>
              关闭
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
