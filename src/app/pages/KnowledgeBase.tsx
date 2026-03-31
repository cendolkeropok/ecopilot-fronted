import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Plus, Search, Edit, Trash2, Eye, Upload, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { ScrollArea } from "../components/ui/scroll-area";

const mockKnowledge = [
  {
    id: "KB001",
    title: "自动驾驶标注规范 v2.0",
    category: "标注规范",
    content: "本规范适用于自动驾驶场景的标注工作...",
    updateTime: "2026-03-20",
    status: "上架",
    attachments: 2,
  },
  {
    id: "KB002",
    title: "质检流程与标准",
    category: "工艺文档",
    content: "质检流程分为三个阶段:初检、复检、终检...",
    updateTime: "2026-03-18",
    status: "上架",
    attachments: 1,
  },
  {
    id: "KB003",
    title: "标注平台常见问题解答",
    category: "常见问题",
    content: "Q: 如何领取任务? A: 登录后进入任务中心...",
    updateTime: "2026-03-15",
    status: "下架",
    attachments: 0,
  },
  {
    id: "KB004",
    title: "新人标注培训视频 - 基础操作",
    category: "培训视频",
    content: "本视频讲解标注平台的基础操作流程，包括任务领取、标注工具使用、提交审核等...",
    updateTime: "2026-03-22",
    status: "上架",
    attachments: 1,
    videoUrl: "https://example.com/video1.mp4",
    duration: "15:30",
  },
  {
    id: "KB005",
    title: "自动驾驶场景标注实战教学",
    category: "培训视频",
    content: "详细讲解自动驾驶场景中车辆、行人、交通标志等目标的标注方法和注意事项...",
    updateTime: "2026-03-21",
    status: "上架",
    attachments: 1,
    videoUrl: "https://example.com/video2.mp4",
    duration: "28:45",
  },
];

export function KnowledgeBase() {
  const [knowledge, setKnowledge] = useState(mockKnowledge);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedKnowledge, setSelectedKnowledge] = useState<any>(mockKnowledge[0]);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  
  const [newKnowledge, setNewKnowledge] = useState({
    title: "",
    category: "标注规范",
    content: "",
  });

  const categories = [
    { value: "all", label: "全部" },
    { value: "标注规范", label: "标注规范" },
    { value: "工艺文档", label: "工艺文档" },
    { value: "常见问题", label: "常见问题" },
    { value: "标准问答", label: "标准问答" },
    { value: "培训视频", label: "培训视频" },
  ];

  const filteredKnowledge = knowledge.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCreateKnowledge = () => {
    if (!newKnowledge.title || !newKnowledge.content) {
      toast.error("请填写标题和内容");
      return;
    }

    const item = {
      id: `KB${String(knowledge.length + 1).padStart(3, '0')}`,
      title: newKnowledge.title,
      category: newKnowledge.category,
      content: newKnowledge.content,
      updateTime: new Date().toISOString().split('T')[0],
      status: "上架",
      attachments: 0,
    };

    setKnowledge([item, ...knowledge]);
    setShowCreateDialog(false);
    setNewKnowledge({
      title: "",
      category: "标注规范",
      content: "",
    });
    toast.success("知识创建成功");
  };

  const toggleStatus = (id: string) => {
    setKnowledge(knowledge.map(item =>
      item.id === id ? { ...item, status: item.status === "上架" ? "下架" : "上架" } : item
    ));
    toast.success("状态更新成功");
  };

  const handleDelete = (id: string) => {
    setKnowledge(knowledge.filter(item => item.id !== id));
    toast.success("知识已删除");
  };

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>知识库管理</CardTitle>
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  新增知识
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>新增知识</DialogTitle>
                  <DialogDescription>
                    创建新的知识库内容,支持版本管理
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>知识标题 *</Label>
                    <Input
                      placeholder="请输入知识标题"
                      value={newKnowledge.title}
                      onChange={(e) => setNewKnowledge({ ...newKnowledge, title: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>知识分类 *</Label>
                    <Tabs 
                      value={newKnowledge.category} 
                      onValueChange={(value) => setNewKnowledge({ ...newKnowledge, category: value })}
                    >
                      <TabsList className="grid w-full grid-cols-5">
                        <TabsTrigger value="标注规范">标注规范</TabsTrigger>
                        <TabsTrigger value="工艺文档">工艺文档</TabsTrigger>
                        <TabsTrigger value="常见问题">常见问题</TabsTrigger>
                        <TabsTrigger value="标准问答">标准问答</TabsTrigger>
                        <TabsTrigger value="培训视频">培训视频</TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>

                  <div className="space-y-2">
                    <Label>知识内容 *</Label>
                    <Textarea
                      placeholder="请输入知识内容,支持富文本编辑"
                      value={newKnowledge.content}
                      onChange={(e) => setNewKnowledge({ ...newKnowledge, content: e.target.value })}
                      rows={8}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>附件上传</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer">
                      <Upload className="h-6 w-6 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm text-gray-600">点击或拖拽文件上传</p>
                    </div>
                  </div>
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    取消
                  </Button>
                  <Button onClick={handleCreateKnowledge}>
                    创建知识
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-12 gap-6">
            {/* 左侧分类树 */}
            <div className="col-span-3">
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="搜索知识..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                {categories.map((category) => (
                  <button
                    key={category.value}
                    onClick={() => setSelectedCategory(category.value)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedCategory === category.value
                        ? "bg-blue-50 text-blue-600 font-medium"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 中间列表 */}
            <div className="col-span-4 border-l border-r border-gray-200 px-4">
              <ScrollArea className="h-[600px]">
                {filteredKnowledge.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500">暂无知识库内容</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-4"
                      onClick={() => setShowCreateDialog(true)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      点击新增知识开始创建
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredKnowledge.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => setSelectedKnowledge(item)}
                        className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedKnowledge?.id === item.id
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-1">
                          <h4 className="font-medium text-sm">{item.title}</h4>
                          <Badge
                            variant={item.status === "上架" ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {item.status}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="text-xs">
                            {item.category}
                          </Badge>
                          <span className="text-xs text-gray-500">{item.updateTime}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </div>

            {/* 右侧详情 */}
            <div className="col-span-5">
              {selectedKnowledge ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{selectedKnowledge.title}</h3>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{selectedKnowledge.category}</Badge>
                        <Badge variant={selectedKnowledge.status === "上架" ? "default" : "secondary"}>
                          {selectedKnowledge.status}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm text-gray-500">
                    最后更新: {selectedKnowledge.updateTime}
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-2">知识内容</h4>
                    <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 whitespace-pre-wrap">
                      {selectedKnowledge.content}
                    </div>
                  </div>

                  {selectedKnowledge.attachments > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">附件 ({selectedKnowledge.attachments})</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 border rounded-lg">
                          <span className="text-sm">标注规范文档.pdf</span>
                          <Button variant="ghost" size="sm">
                            下载
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      预览
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      编辑
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleStatus(selectedKnowledge.id)}
                    >
                      {selectedKnowledge.status === "上架" ? "下架" : "上架"}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(selectedKnowledge.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-2">相关推荐</h4>
                    <div className="space-y-2">
                      {knowledge
                        .filter(k => k.id !== selectedKnowledge.id && k.category === selectedKnowledge.category)
                        .slice(0, 3)
                        .map((item) => (
                          <button
                            key={item.id}
                            onClick={() => setSelectedKnowledge(item)}
                            className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 text-left"
                          >
                            <span className="text-sm">{item.title}</span>
                            <ChevronRight className="h-4 w-4 text-gray-400" />
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  <p>请从左侧选择知识条目查看详情</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}