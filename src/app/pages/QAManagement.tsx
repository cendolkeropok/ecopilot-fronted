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
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { MessageSquare, Send, UserPlus, X, Search } from "lucide-react";
import { toast } from "sonner";
import { Checkbox } from "../components/ui/checkbox";

const mockQuestions = [
  {
    id: "QA001",
    asker: "张三",
    title: "如何标注遮挡目标?",
    project: "自动驾驶场景标注",
    askTime: "2026-03-23 10:30",
    status: "待解答",
    taskId: "TASK001",
  },
  {
    id: "QA002",
    asker: "李四",
    title: "质检标准中的准确率如何计算?",
    project: "智能客服对话标注",
    askTime: "2026-03-22 15:20",
    status: "已解答",
    taskId: "TASK005",
    answer: "准确率 = (正确标注数 / 总标注数) × 100%",
    answerTime: "2026-03-22 16:00",
  },
  {
    id: "QA003",
    asker: "王五",
    title: "标注平台登录异常",
    project: "",
    askTime: "2026-03-21 09:15",
    status: "已关闭",
    taskId: "",
  },
];

export function QAManagement() {
  const [questions, setQuestions] = useState(mockQuestions);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterProject, setFilterProject] = useState("all");
  const [showAnswerDialog, setShowAnswerDialog] = useState(false);
  const [showAssignDialog, setShowAssignDialog] = useState(false);
  const [showCloseDialog, setShowCloseDialog] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<any>(null);
  const [answerContent, setAnswerContent] = useState("");
  const [addToKnowledge, setAddToKnowledge] = useState(false);
  const [closeReason, setCloseReason] = useState("");

  const filteredQuestions = questions.filter((q) => {
    const matchesStatus = filterStatus === "all" || q.status === filterStatus;
    const matchesProject = filterProject === "all" || q.project === filterProject;
    return matchesStatus && matchesProject;
  });

  const handleAnswer = () => {
    if (!answerContent) {
      toast.error("请输入回答内容");
      return;
    }

    setQuestions(questions.map(q =>
      q.id === selectedQuestion.id ? {
        ...q,
        status: "已解答",
        answer: answerContent,
        answerTime: new Date().toLocaleString('zh-CN'),
      } : q
    ));

    setShowAnswerDialog(false);
    setAnswerContent("");
    setAddToKnowledge(false);
    
    if (addToKnowledge) {
      toast.success("回答已提交并加入知识库");
    } else {
      toast.success("回答已提交");
    }
  };

  const handleAssign = (expert: string) => {
    toast.success(`已分配给专家: ${expert}`);
    setShowAssignDialog(false);
  };

  const handleClose = () => {
    if (!closeReason) {
      toast.error("请输入关闭理由");
      return;
    }

    setQuestions(questions.map(q =>
      q.id === selectedQuestion.id ? { ...q, status: "已关闭" } : q
    ));

    setShowCloseDialog(false);
    setCloseReason("");
    toast.success("问题已关闭");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "待解答":
        return "destructive";
      case "已解答":
        return "default";
      case "已关闭":
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>人工答疑管理</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="问题状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="待解答">待解答</SelectItem>
                <SelectItem value="已解答">已解答</SelectItem>
                <SelectItem value="已关闭">已关闭</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterProject} onValueChange={setFilterProject}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="关联项目" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部项目</SelectItem>
                <SelectItem value="自动驾驶场景标注">自动驾驶场景标注</SelectItem>
                <SelectItem value="智能客服对话标注">智能客服对话标注</SelectItem>
                <SelectItem value="医疗影像识别标注">医疗影像识别标注</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="text-center py-12">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500">暂无人工答疑请求</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>问题编号</TableHead>
                  <TableHead>提问人</TableHead>
                  <TableHead>问题标题</TableHead>
                  <TableHead>关联项目</TableHead>
                  <TableHead>提问时间</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredQuestions.map((question) => (
                  <TableRow 
                    key={question.id}
                    className={question.status === "待解答" ? "bg-red-50" : ""}
                  >
                    <TableCell className="font-medium">{question.id}</TableCell>
                    <TableCell>{question.asker}</TableCell>
                    <TableCell className="max-w-[300px]">{question.title}</TableCell>
                    <TableCell>{question.project || "-"}</TableCell>
                    <TableCell>{question.askTime}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(question.status)}>
                        {question.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {question.status === "待解答" && (
                          <>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedQuestion(question);
                                setShowAnswerDialog(true);
                              }}
                            >
                              <Send className="h-4 w-4 mr-1" />
                              解答
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedQuestion(question);
                                setShowAssignDialog(true);
                              }}
                            >
                              <UserPlus className="h-4 w-4 mr-1" />
                              分配
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedQuestion(question);
                                setShowCloseDialog(true);
                              }}
                            >
                              <X className="h-4 w-4 mr-1 text-red-500" />
                              关闭
                            </Button>
                          </>
                        )}
                        {question.status === "已解答" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedQuestion(question);
                              setShowAnswerDialog(true);
                            }}
                          >
                            查看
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

      {/* 解答对话框 */}
      <Dialog open={showAnswerDialog} onOpenChange={setShowAnswerDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedQuestion?.status === "已解答" ? "查看解答" : "解答问题"}
            </DialogTitle>
          </DialogHeader>

          {selectedQuestion && (
            <div className="space-y-4">
              {/* 问题溯源 */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600">提问人:</span>
                    <span className="ml-2 font-medium">{selectedQuestion.asker}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">提问时间:</span>
                    <span className="ml-2">{selectedQuestion.askTime}</span>
                  </div>
                  {selectedQuestion.taskId && (
                    <div>
                      <span className="text-gray-600">任务ID:</span>
                      <span className="ml-2 text-blue-600">{selectedQuestion.taskId}</span>
                    </div>
                  )}
                  {selectedQuestion.project && (
                    <div>
                      <span className="text-gray-600">关联项目:</span>
                      <span className="ml-2">{selectedQuestion.project}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* 问题详情 */}
              <div>
                <Label className="mb-2 block">问题内容</Label>
                <div className="border rounded-lg p-4 bg-white">
                  <p className="text-sm">{selectedQuestion.title}</p>
                </div>
              </div>

              {/* 原始数据 */}
              {selectedQuestion.taskId && (
                <div>
                  <Label className="mb-2 block">原始数据</Label>
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <p className="text-sm text-gray-600">数据ID: {selectedQuestion.taskId}-001</p>
                    <p className="text-xs text-gray-500 mt-2">
                      可在此查看相关标注数据和上下文信息
                    </p>
                  </div>
                </div>
              )}

              {/* 回答区域 */}
              {selectedQuestion.status === "已解答" ? (
                <div>
                  <Label className="mb-2 block">解答内容</Label>
                  <div className="border rounded-lg p-4 bg-blue-50">
                    <p className="text-sm">{selectedQuestion.answer}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      解答时间: {selectedQuestion.answerTime}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <Label className="mb-2 block">回答内容</Label>
                    <Textarea
                      placeholder="请输入回答内容,支持引用知识库"
                      value={answerContent}
                      onChange={(e) => setAnswerContent(e.target.value)}
                      rows={6}
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="addToKnowledge"
                      checked={addToKnowledge}
                      onCheckedChange={(checked) => setAddToKnowledge(checked as boolean)}
                    />
                    <label
                      htmlFor="addToKnowledge"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      将此答案加入知识库
                    </label>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="text-sm text-blue-900 font-medium mb-2">引用知识库</p>
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="搜索知识库内容..."
                          className="w-full pl-10 pr-4 py-2 border border-blue-300 rounded-lg text-sm"
                        />
                      </div>
                      <Button variant="outline" size="sm">
                        插入
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAnswerDialog(false)}>
              {selectedQuestion?.status === "已解答" ? "关闭" : "取消"}
            </Button>
            {selectedQuestion?.status !== "已解答" && (
              <Button onClick={handleAnswer}>
                提交回答
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 分配专家对话框 */}
      <Dialog open={showAssignDialog} onOpenChange={setShowAssignDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>分配专家</DialogTitle>
            <DialogDescription>
              选择对应领域的专家处理此问题
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            <Label>选择专家</Label>
            <Select onValueChange={handleAssign}>
              <SelectTrigger>
                <SelectValue placeholder="请选择专家" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="王专家">王专家 - 自动驾驶领域</SelectItem>
                <SelectItem value="李专家">李专家 - 医疗影像领域</SelectItem>
                <SelectItem value="赵专家">赵专家 - 客服对话领域</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAssignDialog(false)}>
              取消
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 关闭问题对话框 */}
      <Dialog open={showCloseDialog} onOpenChange={setShowCloseDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>关闭问题</DialogTitle>
            <DialogDescription>
              请输入关闭理由,此操作将通知提问人
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            <Label>关闭理由</Label>
            <Textarea
              placeholder="如:问题重复、非平台相关问题等"
              value={closeReason}
              onChange={(e) => setCloseReason(e.target.value)}
              rows={4}
            />
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCloseDialog(false)}>
              取消
            </Button>
            <Button onClick={handleClose}>
              确认关闭
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
