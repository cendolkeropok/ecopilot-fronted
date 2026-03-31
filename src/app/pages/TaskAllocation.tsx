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
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Input } from "../components/ui/input";
import { Sparkles, Users, Undo2, RefreshCw, Search, Plus, X, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Progress } from "../components/ui/progress";
import { Slider } from "../components/ui/slider";
import { Checkbox } from "../components/ui/checkbox";

const mockAnnotators = [
  {
    id: "U001",
    name: "张三",
    group: "内部一组",
    type: "内部",
    fatigue: 20,
    currentTasks: 120,
    efficiency: 23,
    accuracy: 95,
    load: "低",
  },
  {
    id: "U002",
    name: "李四",
    group: "内部一组",
    type: "内部",
    fatigue: 35,
    currentTasks: 250,
    efficiency: 45,
    accuracy: 92,
    load: "中",
  },
  {
    id: "U003",
    name: "王五",
    group: "外包一组",
    type: "外包",
    fatigue: 65,
    currentTasks: 380,
    efficiency: 78,
    accuracy: 88,
    load: "高",
  },
  {
    id: "U004",
    name: "赵六",
    group: "外包一组",
    type: "外包",
    fatigue: 45,
    currentTasks: 290,
    efficiency: 56,
    accuracy: 90,
    load: "中",
  },
  {
    id: "U005",
    name: "孙七",
    group: "内部一组",
    type: "内部",
    fatigue: 15,
    currentTasks: 80,
    efficiency: 15,
    accuracy: 97,
    load: "低",
  },
  {
    id: "U006",
    name: "周八",
    group: "外包一组",
    type: "外包",
    fatigue: 55,
    currentTasks: 320,
    efficiency: 68,
    accuracy: 89,
    load: "高",
  },
];

const mockTasks = [
  {
    id: "TASK001",
    name: "自动驾驶场景标注-批次1",
    project: "自动驾驶场景标注",
    dataPackage: "PKG001",
    totalCount: 1000,
    assignedTo: "张三",
    type: "内部",
    load: "低",
    status: "已领取",
  },
  {
    id: "TASK002",
    name: "智能客服对话标注-批次1",
    project: "智能客服对话标注",
    dataPackage: "PKG002",
    totalCount: 500,
    assignedTo: "李四",
    type: "内部",
    load: "中",
    status: "部分领取",
  },
  {
    id: "TASK003",
    name: "医疗影像识别标注-批次1",
    project: "医疗影像识别标注",
    dataPackage: "PKG003",
    totalCount: 800,
    assignedTo: "",
    type: "",
    load: "",
    status: "未分配",
  },
];

export function TaskAllocation() {
  const [taskType, setTaskType] = useState("annotation");
  const [allocationMode, setAllocationMode] = useState<"manual" | "ai">("manual");
  const [tasks, setTasks] = useState(mockTasks);
  const [selectedGroup, setSelectedGroup] = useState("all");
  const [isAiAllocating, setIsAiAllocating] = useState(false);
  const [showNewGroupDialog, setShowNewGroupDialog] = useState(false);
  const [showSplitDialog, setShowSplitDialog] = useState(false);
  const [showManualAssignDialog, setShowManualAssignDialog] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [newGroupName, setNewGroupName] = useState("");
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterLoad, setFilterLoad] = useState("all");
  
  // 分包设置 - 改为不均分，手动输入每包数量
  const [splitPackages, setSplitPackages] = useState<Array<{id: number, count: number}>>([
    { id: 1, count: 0 },
    { id: 2, count: 0 },
  ]);
  const [qcRatio, setQcRatio] = useState([10]);
  
  const [groups, setGroups] = useState([
    { id: "internal1", name: "内部一组", members: ["U001", "U002", "U005"] },
    { id: "external1", name: "外包一组", members: ["U003", "U004", "U006"] },
  ]);

  const handleAiAllocation = () => {
    setIsAiAllocating(true);
    
    // 模拟AI分配
    setTimeout(() => {
      const unassignedTasks = tasks.filter(t => t.status === "未分配");
      const updatedTasks = tasks.map(task => {
        if (task.status === "未分配") {
          const randomAnnotator = mockAnnotators[Math.floor(Math.random() * mockAnnotators.length)];
          return {
            ...task,
            assignedTo: randomAnnotator.name,
            type: randomAnnotator.type,
            load: randomAnnotator.load,
            status: "已分配",
          };
        }
        return task;
      });
      
      setTasks(updatedTasks);
      setIsAiAllocating(false);
      toast.success(`AI已自动分配 ${unassignedTasks.length} 个任务`);
    }, 2000);
  };

  const handleRevokeTask = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? {
        ...task,
        assignedTo: "",
        type: "",
        load: "",
        status: "未分配",
      } : task
    ));
    toast.success("任务已撤回");
  };

  const handleAddNewGroup = () => {
    if (newGroupName.trim() && selectedMembers.length > 0) {
      const newGroup = { 
        id: `group${groups.length + 1}`, 
        name: newGroupName,
        members: selectedMembers,
      };
      setGroups([...groups, newGroup]);
      setShowNewGroupDialog(false);
      setNewGroupName("");
      setSelectedMembers([]);
      toast.success(`已添加新分组: ${newGroupName}，包含 ${selectedMembers.length} 名成员`);
    } else {
      toast.error("请填写分组名称并选择成员");
    }
  };

  const handleSplitTask = () => {
    if (!selectedTask) return;
    
    const totalAllocated = splitPackages.reduce((sum, pkg) => sum + pkg.count, 0);
    
    if (totalAllocated === 0) {
      toast.error("请至少为一个数据包设置数量");
      return;
    }
    
    if (totalAllocated > selectedTask.totalCount) {
      toast.error(`分配总量(${totalAllocated})超过任务总量(${selectedTask.totalCount})`);
      return;
    }
    
    toast.success(`已将任务拆分为 ${splitPackages.length} 个数据包，总计 ${totalAllocated} 条，质检比例 ${qcRatio[0]}%`);
    setShowSplitDialog(false);
    setSelectedTask(null);
    setSplitPackages([{ id: 1, count: 0 }, { id: 2, count: 0 }]);
  };

  const addSplitPackage = () => {
    setSplitPackages([...splitPackages, { id: splitPackages.length + 1, count: 0 }]);
  };

  const removeSplitPackage = (id: number) => {
    if (splitPackages.length > 2) {
      setSplitPackages(splitPackages.filter(pkg => pkg.id !== id));
    }
  };

  const updatePackageCount = (id: number, count: number) => {
    setSplitPackages(splitPackages.map(pkg => 
      pkg.id === id ? { ...pkg, count: Math.max(0, count) } : pkg
    ));
  };

  const toggleMemberSelection = (memberId: string) => {
    setSelectedMembers(prev =>
      prev.includes(memberId)
        ? prev.filter(id => id !== memberId)
        : [...prev, memberId]
    );
  };

  // 筛选标注员
  const filteredAnnotators = mockAnnotators.filter(annotator => {
    const matchesSearch = annotator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         annotator.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || annotator.type === filterType;
    const matchesLoad = filterLoad === "all" || annotator.load === filterLoad;
    const matchesGroup = selectedGroup === "all" || annotator.group === groups.find(g => g.id === selectedGroup)?.name;
    
    return matchesSearch && matchesType && matchesLoad && matchesGroup;
  });

  const getLoadColor = (load: string) => {
    switch (load) {
      case "低":
        return "bg-green-100 text-green-800";
      case "中":
        return "bg-yellow-100 text-yellow-800";
      case "高":
        return "bg-orange-100 text-orange-800";
      case "满":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* 顶部小组信息 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-gray-600" />
          <span className="text-sm text-gray-600">当前分组:</span>
          <div className="flex gap-2">
            {groups.map(group => (
              <Badge key={group.id} variant="outline" className="flex items-center gap-1">
                {group.name}
                <span className="text-xs text-gray-500">({group.members.length}人)</span>
              </Badge>
            ))}
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => setShowNewGroupDialog(true)}>
          <UserPlus className="h-4 w-4 mr-2" />
          新建小组
        </Button>
      </div>

      {/* 顶部标签切换 */}
      <Card>
        <CardHeader>
          <Tabs value={taskType} onValueChange={setTaskType}>
            <TabsList>
              <TabsTrigger value="annotation">标注任务分配</TabsTrigger>
              <TabsTrigger value="qc">质检任务分配</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          {/* 分配模式切换 */}
          <div className="flex items-center gap-4 mb-6">
            <Label>分配模式:</Label>
            <div className="flex gap-2">
              <Button
                variant={allocationMode === "manual" ? "default" : "outline"}
                onClick={() => setAllocationMode("manual")}
              >
                <Users className="h-4 w-4 mr-2" />
                手动分配
              </Button>
              <Button
                variant={allocationMode === "ai" ? "default" : "outline"}
                onClick={() => setAllocationMode("ai")}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                智能分配
              </Button>
            </div>
          </div>

          {/* AI分配模式 */}
          {allocationMode === "ai" && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm flex-shrink-0">
                  AI
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-blue-900 mb-2">智能分配说明</h4>
                  <p className="text-sm text-blue-700 mb-3">
                    AI 将根据标注员的疲劳度、当前作业量、效率排名和准确率等指标,自动匹配最适合的标注员
                  </p>
                  <Button 
                    onClick={handleAiAllocation}
                    disabled={isAiAllocating}
                  >
                    {isAiAllocating ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        AI 匹配中...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 mr-2" />
                        开始智能分配
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* 手动分配模式 */}
          {allocationMode === "manual" && (
            <div className="space-y-6">
              {/* 任务分包设置 */}
              <Card className="border-blue-200 bg-blue-50/30">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span>任务分包设置</span>
                    <Badge variant="outline" className="bg-white">灵活分配</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* 选择任务 */}
                    <div className="space-y-2">
                      <Label>选择要分包的任务</Label>
                      <Select
                        value={selectedTask?.id || ""}
                        onValueChange={(value) => {
                          const task = tasks.find(t => t.id === value);
                          setSelectedTask(task);
                          // 重置分包设置
                          setSplitPackages([{ id: 1, count: 0 }, { id: 2, count: 0 }]);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="请选择未分配的任务" />
                        </SelectTrigger>
                        <SelectContent>
                          {tasks.filter(t => t.status === "未分配").length === 0 ? (
                            <SelectItem value="none" disabled>暂无未分配任务</SelectItem>
                          ) : (
                            tasks.filter(t => t.status === "未分配").map(task => (
                              <SelectItem key={task.id} value={task.id}>
                                {task.name} ({task.totalCount} 条)
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                    </div>

                    {selectedTask && (
                      <>
                        {/* 任务信息 */}
                        <div className="bg-white border rounded-lg p-3">
                          <div className="grid grid-cols-3 gap-2 text-sm">
                            <div>
                              <span className="text-gray-600">任务总量:</span>
                              <span className="font-medium ml-2">{selectedTask.totalCount} 条</span>
                            </div>
                            <div>
                              <span className="text-gray-600">数据包:</span>
                              <span className="font-medium ml-2">{selectedTask.dataPackage}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">关联项目:</span>
                              <span className="font-medium ml-2">{selectedTask.project}</span>
                            </div>
                          </div>
                        </div>

                        {/* 分包数量设置 */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between mb-2">
                            <Label>数据包设置（灵活分配）</Label>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={addSplitPackage}
                            >
                              <Plus className="h-4 w-4 mr-1" />
                              添加数据包
                            </Button>
                          </div>
                          <div className="space-y-2 max-h-[200px] overflow-y-auto border rounded-lg p-3 bg-white">
                            {splitPackages.map((pkg, index) => (
                              <div key={pkg.id} className="flex items-center gap-2">
                                <span className="text-sm text-gray-600 w-16">包 {index + 1}:</span>
                                <Input
                                  type="number"
                                  placeholder="数量"
                                  value={pkg.count || ""}
                                  onChange={(e) => updatePackageCount(pkg.id, parseInt(e.target.value) || 0)}
                                  className="flex-1"
                                  min={0}
                                  max={selectedTask.totalCount}
                                />
                                <span className="text-xs text-gray-500">条</span>
                                {splitPackages.length > 2 && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeSplitPackage(pkg.id)}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                )}
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center justify-between text-sm pt-2 border-t bg-white px-2 py-1 rounded">
                            <span className="text-gray-600">已分配总量:</span>
                            <span className={`font-medium ${
                              splitPackages.reduce((sum, pkg) => sum + pkg.count, 0) > selectedTask.totalCount
                                ? "text-red-600"
                                : "text-blue-600"
                            }`}>
                              {splitPackages.reduce((sum, pkg) => sum + pkg.count, 0)} / {selectedTask.totalCount} 条
                            </span>
                          </div>
                        </div>

                        {/* 质检比例 */}
                        <div className="space-y-2">
                          <Label>质检比例: {qcRatio[0]}%</Label>
                          <Slider
                            value={qcRatio}
                            onValueChange={setQcRatio}
                            min={0}
                            max={100}
                            step={5}
                            className="bg-white py-2"
                          />
                          <p className="text-xs text-gray-500">
                            每包将抽取 {qcRatio[0]}% 的数据进行质检
                          </p>
                        </div>

                        {/* 操作按钮 */}
                        <div className="flex items-center gap-2 pt-2">
                          <Button onClick={handleSplitTask} className="flex-1">
                            确认分包
                          </Button>
                          <Button 
                            variant="outline" 
                            onClick={() => {
                              setSelectedTask(null);
                              setSplitPackages([{ id: 1, count: 0 }, { id: 2, count: 0 }]);
                            }}
                          >
                            取消
                          </Button>
                        </div>

                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <p className="text-sm text-blue-800">
                            💡 将创建 {splitPackages.filter(p => p.count > 0).length} 个数据包，总计 {splitPackages.reduce((sum, pkg) => sum + pkg.count, 0)} 条数据（质检比例 {qcRatio[0]}%）
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* 标注员动态画像 */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">标注员动态画像</h3>
                  <div className="flex items-center gap-2">
                    {/* 搜索框 */}
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="搜索姓名/编号..."
                        className="pl-10 w-[180px]"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>

                    {/* 筛选 */}
                    <Select value={selectedGroup} onValueChange={setSelectedGroup}>
                      <SelectTrigger className="w-[150px]">
                        <SelectValue placeholder="查看分组" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部标注员</SelectItem>
                        {groups.map(group => (
                          <SelectItem key={group.id} value={group.id}>{group.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger className="w-[120px]">
                        <SelectValue placeholder="人员类型" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部类型</SelectItem>
                        <SelectItem value="内部">内部</SelectItem>
                        <SelectItem value="外包">外包</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={filterLoad} onValueChange={setFilterLoad}>
                      <SelectTrigger className="w-[120px]">
                        <SelectValue placeholder="负载状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部负载</SelectItem>
                        <SelectItem value="低">低负载</SelectItem>
                        <SelectItem value="中">中负载</SelectItem>
                        <SelectItem value="高">高负载</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {filteredAnnotators.length === 0 ? (
                  <div className="text-center py-12 border rounded-lg">
                    <p className="text-gray-500">没有符合条件的标注员</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {filteredAnnotators.map((annotator) => (
                      <Card key={annotator.id} className="relative overflow-hidden">
                        <div className={`absolute top-0 right-0 w-16 h-16 ${
                          annotator.type === "内部" ? "bg-blue-500/10" : "bg-orange-500/10"
                        } rounded-bl-full`} />
                        <CardContent className="pt-4">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-semibold">{annotator.name}</h4>
                              <p className="text-xs text-gray-500">{annotator.id}</p>
                              <Badge variant={annotator.type === "内部" ? "default" : "secondary"} className="text-xs mt-1">
                                {annotator.type}
                              </Badge>
                            </div>
                            <Badge className={getLoadColor(annotator.load)}>
                              {annotator.load}
                            </Badge>
                          </div>
                          
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">疲劳度:</span>
                              <span className="font-medium">{annotator.fatigue}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">当前作业量:</span>
                              <span className="font-medium">{annotator.currentTasks}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">效率排名:</span>
                              <span className="font-medium">第 {annotator.efficiency} 名</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">今日准确率:</span>
                              <span className="font-medium text-green-600">{annotator.accuracy}%</span>
                            </div>
                          </div>

                          {allocationMode === "ai" && annotator.load === "低" && (
                            <div className="mt-3 pt-3 border-t border-gray-200">
                              <div className="flex items-center gap-1 text-xs text-blue-600">
                                <Sparkles className="h-3 w-3" />
                                <span>AI推荐: 适合分配高优先级任务</span>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              {/* 任务分配列表 */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">任务分配列表</h3>
                  <div className="flex items-center gap-2">
                    <Select>
                      <SelectTrigger className="w-[150px]">
                        <SelectValue placeholder="筛选状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部状态</SelectItem>
                        <SelectItem value="unassigned">未分配</SelectItem>
                        <SelectItem value="assigned">已分配</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {tasks.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500 mb-4">暂无{taskType === "annotation" ? "标注" : "质检"}任务可分配</p>
                    <p className="text-sm text-gray-400">可从项目管理创建任务后再分配</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>任务编号</TableHead>
                        <TableHead>任务名称</TableHead>
                        <TableHead>关联项目</TableHead>
                        <TableHead>数据包</TableHead>
                        <TableHead>待分配量</TableHead>
                        <TableHead>已分配至</TableHead>
                        <TableHead>人员类型</TableHead>
                        <TableHead>人员负载</TableHead>
                        <TableHead>领取状态</TableHead>
                        <TableHead>操作</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tasks.map((task) => (
                        <TableRow key={task.id}>
                          <TableCell className="font-medium">{task.id}</TableCell>
                          <TableCell>{task.name}</TableCell>
                          <TableCell>{task.project}</TableCell>
                          <TableCell>{task.dataPackage}</TableCell>
                          <TableCell>{task.totalCount.toLocaleString()}</TableCell>
                          <TableCell>
                            {task.assignedTo ? (
                              <span className="font-medium">{task.assignedTo}</span>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </TableCell>
                          <TableCell>
                            {task.type && (
                              <Badge variant={task.type === "内部" ? "default" : "secondary"}>
                                {task.type}
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            {task.load && (
                              <Badge className={getLoadColor(task.load)}>
                                {task.load}
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge variant={
                              task.status === "已领取" ? "default" :
                              task.status === "部分领取" ? "secondary" :
                              "outline"
                            }>
                              {task.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {task.status !== "未分配" ? (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleRevokeTask(task.id)}
                                >
                                  <Undo2 className="h-4 w-4" />
                                </Button>
                              ) : (
                                <>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                      setSelectedTask(task);
                                      setShowSplitDialog(true);
                                    }}
                                  >
                                    分包
                                  </Button>
                                  <Select
                                    onValueChange={(value) => {
                                      if (value === "new_group") {
                                        setShowNewGroupDialog(true);
                                      } else {
                                        const annotator = mockAnnotators.find(a => a.id === value);
                                        if (annotator) {
                                          setTasks(tasks.map(t => 
                                            t.id === task.id ? {
                                              ...t,
                                              assignedTo: annotator.name,
                                              type: annotator.type,
                                              load: annotator.load,
                                              status: "已分配",
                                            } : t
                                          ));
                                          toast.success(`已分配给 ${annotator.name}`);
                                        }
                                      }
                                    }}
                                  >
                                    <SelectTrigger className="w-[120px] h-8">
                                      <SelectValue placeholder="分配给..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {mockAnnotators.map(annotator => (
                                        <SelectItem key={annotator.id} value={annotator.id}>
                                          {annotator.name}
                                        </SelectItem>
                                      ))}
                                      <SelectItem value="new_group" className="text-blue-600 font-medium">
                                        + 新建小组
                                      </SelectItem>
                                    </SelectContent>
                                  </Select>
                                </>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 新建小组对话框 */}
      <Dialog open={showNewGroupDialog} onOpenChange={setShowNewGroupDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>新建标注小组</DialogTitle>
            <DialogDescription>
              输入小组名称并选择小组成员
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>小组名称 *</Label>
              <Input
                placeholder="请输入小组名称"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>选择成员 * (已选 {selectedMembers.length} 人)</Label>
              <div className="border rounded-lg p-4 max-h-[400px] overflow-y-auto">
                <div className="grid grid-cols-2 gap-3">
                  {mockAnnotators.map((annotator) => (
                    <label
                      key={annotator.id}
                      className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedMembers.includes(annotator.id)
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <Checkbox
                        checked={selectedMembers.includes(annotator.id)}
                        onCheckedChange={() => toggleMemberSelection(annotator.id)}
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{annotator.name}</span>
                          <Badge variant={annotator.type === "内部" ? "default" : "secondary"} className="text-xs">
                            {annotator.type}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-500">{annotator.group}</p>
                      </div>
                      <Badge className={getLoadColor(annotator.load)} variant="outline">
                        {annotator.load}
                      </Badge>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {selectedMembers.length > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800">
                  💡 已选择 {selectedMembers.length} 名成员加入小组
                </p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowNewGroupDialog(false);
              setNewGroupName("");
              setSelectedMembers([]);
            }}>
              取消
            </Button>
            <Button onClick={handleAddNewGroup}>
              创建小组
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 分包对话框 */}
      <Dialog open={showSplitDialog} onOpenChange={setShowSplitDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>任务分包设置</DialogTitle>
            <DialogDescription>
              将任务 {selectedTask?.name} 拆分为多个数据包
            </DialogDescription>
          </DialogHeader>

          {selectedTask && (
            <div className="space-y-4">
              <div className="bg-gray-50 border rounded-lg p-3">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-600">任务总量:</span>
                    <span className="font-medium ml-2">{selectedTask.totalCount} 条</span>
                  </div>
                  <div>
                    <span className="text-gray-600">数据包:</span>
                    <span className="font-medium ml-2">{selectedTask.dataPackage}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>质检比例: {qcRatio[0]}%</Label>
                <Slider
                  value={qcRatio}
                  onValueChange={setQcRatio}
                  min={0}
                  max={100}
                  step={5}
                />
                <p className="text-xs text-gray-500">
                  每包将抽取 {qcRatio[0]}% 的数据进行质检
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between mb-2">
                  <Label>数据包设置（灵活分配）</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={addSplitPackage}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    添加数据包
                  </Button>
                </div>
                <div className="space-y-2 max-h-[200px] overflow-y-auto border rounded-lg p-3">
                  {splitPackages.map((pkg, index) => (
                    <div key={pkg.id} className="flex items-center gap-2">
                      <span className="text-sm text-gray-600 w-16">包 {index + 1}:</span>
                      <Input
                        type="number"
                        placeholder="数量"
                        value={pkg.count || ""}
                        onChange={(e) => updatePackageCount(pkg.id, parseInt(e.target.value) || 0)}
                        className="flex-1"
                        min={0}
                        max={selectedTask.totalCount}
                      />
                      <span className="text-xs text-gray-500">条</span>
                      {splitPackages.length > 2 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeSplitPackage(pkg.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm pt-2 border-t">
                  <span className="text-gray-600">已分配总量:</span>
                  <span className={`font-medium ${
                    splitPackages.reduce((sum, pkg) => sum + pkg.count, 0) > selectedTask.totalCount
                      ? "text-red-600"
                      : "text-blue-600"
                  }`}>
                    {splitPackages.reduce((sum, pkg) => sum + pkg.count, 0)} / {selectedTask.totalCount} 条
                  </span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800">
                  💡 将创建 {splitPackages.filter(p => p.count > 0).length} 个数据包，总计 {splitPackages.reduce((sum, pkg) => sum + pkg.count, 0)} 条数据（质检比例 {qcRatio[0]}%）
                </p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowSplitDialog(false);
              setSelectedTask(null);
            }}>
              取消
            </Button>
            <Button onClick={handleSplitTask}>
              确认分包
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}