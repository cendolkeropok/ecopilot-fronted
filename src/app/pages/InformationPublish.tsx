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
import { Plus, Edit, Undo2, Bell, Upload } from "lucide-react";
import { toast } from "sonner";

const mockMessages = [
  {
    id: "MSG001",
    title: "自动驾驶标注工艺更新通知",
    type: "工艺更新",
    scope: "自动驾驶场景标注项目",
    publishTime: "2026-03-20 14:30",
    readRate: 85,
    readCount: 17,
    totalCount: 20,
    urgency: "普通",
  },
  {
    id: "MSG002",
    title: "系统维护通知",
    type: "临时通知",
    scope: "全公司",
    publishTime: "2026-03-19 09:00",
    readRate: 100,
    readCount: 50,
    totalCount: 50,
    urgency: "紧急",
  },
  {
    id: "MSG003",
    title: "新标注员培训安排",
    type: "培训通知",
    scope: "内部一组",
    publishTime: "2026-03-18 16:00",
    readRate: 60,
    readCount: 6,
    totalCount: 10,
    urgency: "特急",
  },
];

export function InformationPublish() {
  const [messages, setMessages] = useState(mockMessages);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showReaderDialog, setShowReaderDialog] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  
  const [newMessage, setNewMessage] = useState({
    title: "",
    type: "工艺更新",
    content: "",
    scope: "project",
    urgency: "normal",
  });

  const handlePublish = () => {
    if (!newMessage.title || !newMessage.content) {
      toast.error("请填写标题和内容");
      return;
    }

    const message = {
      id: `MSG${String(messages.length + 1).padStart(3, '0')}`,
      title: newMessage.title,
      type: newMessage.type,
      scope: newMessage.scope === "all" ? "全公司" : "指定项目/分组",
      publishTime: new Date().toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }).replace(/\//g, '-'),
      readRate: 0,
      readCount: 0,
      totalCount: 20,
      urgency: newMessage.urgency === "urgent" ? "紧急" : newMessage.urgency === "critical" ? "特急" : "普通",
    };

    setMessages([message, ...messages]);
    setShowCreateDialog(false);
    setNewMessage({
      title: "",
      type: "工艺更新",
      content: "",
      scope: "project",
      urgency: "normal",
    });
    toast.success("信息发布成功");
  };

  const handleRevoke = (id: string) => {
    setMessages(messages.filter(m => m.id !== id));
    toast.success("信息已撤回");
  };

  const handleRemind = (message: any) => {
    toast.success(`已向 ${message.totalCount - message.readCount} 名未读人员发送二次提醒`);
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "特急":
        return "destructive";
      case "紧急":
        return "default";
      default:
        return "secondary";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>信息发布</CardTitle>
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  发布新信息
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>发布新信息</DialogTitle>
                  <DialogDescription>
                    填写信息内容并选择推送范围,特急信息需要标注员确认已读
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>信息标题 *</Label>
                    <Input
                      placeholder="请输入信息标题"
                      value={newMessage.title}
                      onChange={(e) => setNewMessage({ ...newMessage, title: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>信息类型 *</Label>
                      <Select
                        value={newMessage.type}
                        onValueChange={(value) => setNewMessage({ ...newMessage, type: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="工艺更新">工艺更新</SelectItem>
                          <SelectItem value="临时通知">临时通知</SelectItem>
                          <SelectItem value="培训通知">培训通知</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>紧急程度 *</Label>
                      <Select
                        value={newMessage.urgency}
                        onValueChange={(value) => setNewMessage({ ...newMessage, urgency: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="normal">普通</SelectItem>
                          <SelectItem value="urgent">紧急</SelectItem>
                          <SelectItem value="critical">特急 (需确认已读)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>推送范围 *</Label>
                    <Select
                      value={newMessage.scope}
                      onValueChange={(value) => setNewMessage({ ...newMessage, scope: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全公司</SelectItem>
                        <SelectItem value="project">按项目</SelectItem>
                        <SelectItem value="group">按标注员组</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {newMessage.scope !== "all" && (
                    <div className="space-y-2">
                      <Label>选择{newMessage.scope === "project" ? "项目" : "分组"}</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="请选择" />
                        </SelectTrigger>
                        <SelectContent>
                          {newMessage.scope === "project" ? (
                            <>
                              <SelectItem value="proj1">自动驾驶场景标注</SelectItem>
                              <SelectItem value="proj2">智能客服对话标注</SelectItem>
                              <SelectItem value="proj3">医疗影像识别标注</SelectItem>
                            </>
                          ) : (
                            <>
                              <SelectItem value="group1">内部一组</SelectItem>
                              <SelectItem value="group2">外包一组</SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label>信息内容 *</Label>
                    <Textarea
                      placeholder="请输入信息内容,支持富文本编辑"
                      value={newMessage.content}
                      onChange={(e) => setNewMessage({ ...newMessage, content: e.target.value })}
                      rows={6}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>附件上传</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer">
                      <Upload className="h-6 w-6 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm text-gray-600">点击或拖拽文件上传</p>
                      <p className="text-xs text-gray-400 mt-1">支持图片、文档、表格等格式</p>
                    </div>
                  </div>
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    取消
                  </Button>
                  <Button 
                    onClick={handlePublish}
                    disabled={!newMessage.title || !newMessage.content}
                  >
                    发布信息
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
                <SelectValue placeholder="信息类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部类型</SelectItem>
                <SelectItem value="工艺更新">工艺更新</SelectItem>
                <SelectItem value="临时通知">临时通知</SelectItem>
                <SelectItem value="培训通知">培训通知</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="推送范围" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部范围</SelectItem>
                <SelectItem value="company">全公司</SelectItem>
                <SelectItem value="project">指定项目</SelectItem>
                <SelectItem value="group">指定分组</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {messages.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500 mb-4">暂无发布记录</p>
              <Button variant="outline" onClick={() => setShowCreateDialog(true)}>
                <Plus className="h-4 w-4 mr-2" />
                点击发布新信息同步工艺/通知
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>信息编号</TableHead>
                  <TableHead>标题</TableHead>
                  <TableHead>信息类型</TableHead>
                  <TableHead>推送范围</TableHead>
                  <TableHead>发布时间</TableHead>
                  <TableHead>紧急程度</TableHead>
                  <TableHead>已读率</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {messages.map((message) => (
                  <TableRow key={message.id}>
                    <TableCell className="font-medium">{message.id}</TableCell>
                    <TableCell className="max-w-[300px]">{message.title}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{message.type}</Badge>
                    </TableCell>
                    <TableCell>{message.scope}</TableCell>
                    <TableCell>{message.publishTime}</TableCell>
                    <TableCell>
                      <Badge variant={getUrgencyColor(message.urgency)}>
                        {message.urgency}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <button
                        className="text-blue-600 hover:underline"
                        onClick={() => {
                          setSelectedMessage(message);
                          setShowReaderDialog(true);
                        }}
                      >
                        {message.readRate}% ({message.readCount}/{message.totalCount})
                      </button>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        {message.readRate < 100 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemind(message)}
                          >
                            <Bell className="h-4 w-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRevoke(message.id)}
                        >
                          <Undo2 className="h-4 w-4 text-red-500" />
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

      {/* 已读人员列表对话框 */}
      <Dialog open={showReaderDialog} onOpenChange={setShowReaderDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>阅读情况 - {selectedMessage?.title}</DialogTitle>
            <DialogDescription>
              已读 {selectedMessage?.readCount} / {selectedMessage?.totalCount} 人
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-2">已读人员</h4>
              <div className="border rounded-lg divide-y max-h-[200px] overflow-y-auto">
                {["张三", "李四", "王五"].map((name, i) => (
                  <div key={i} className="p-2 flex justify-between items-center text-sm">
                    <span>{name}</span>
                    <span className="text-gray-500">2026-03-20 15:30</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium">未读人员</h4>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => selectedMessage && handleRemind(selectedMessage)}
                >
                  <Bell className="h-3 w-3 mr-1" />
                  二次提醒
                </Button>
              </div>
              <div className="border rounded-lg divide-y max-h-[200px] overflow-y-auto">
                {["赵六", "钱七", "孙八"].map((name, i) => (
                  <div key={i} className="p-2 text-sm text-gray-600">
                    {name}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReaderDialog(false)}>
              关闭
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
