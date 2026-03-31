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
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Award, Send, Eye, TrendingUp, Trophy, Star } from "lucide-react";
import { toast } from "sonner";
import { Checkbox } from "../components/ui/checkbox";

const mockRankings = [
  {
    rank: 1,
    name: "张三",
    completed: 2500,
    accuracy: 98,
    efficiency: 95,
    score: 97,
    qualified: true,
  },
  {
    rank: 2,
    name: "李四",
    completed: 2300,
    accuracy: 96,
    efficiency: 92,
    score: 94,
    qualified: true,
  },
  {
    rank: 3,
    name: "王五",
    completed: 2100,
    accuracy: 94,
    efficiency: 88,
    score: 91,
    qualified: true,
  },
  {
    rank: 4,
    name: "赵六",
    completed: 1900,
    accuracy: 95,
    efficiency: 85,
    score: 88,
    qualified: false,
  },
  {
    rank: 5,
    name: "钱七",
    completed: 1800,
    accuracy: 93,
    efficiency: 82,
    score: 85,
    qualified: false,
  },
];

const mockIncentiveRecords = [
  {
    id: "INC001",
    recipient: "张三",
    type: "积分",
    amount: 500,
    rule: "月度榜首奖励",
    time: "2026-03-01",
    status: "已发放",
  },
  {
    id: "INC002",
    recipient: "李四",
    type: "荣誉",
    amount: 1,
    rule: "优秀标注员",
    time: "2026-03-01",
    status: "已发放",
  },
  {
    id: "INC003",
    recipient: "王五",
    type: "积分",
    amount: 300,
    rule: "完成量达标奖励",
    time: "2026-03-15",
    status: "待发放",
  },
];

export function IncentiveManagement() {
  const [period, setPeriod] = useState("month");
  const [rankings, setRankings] = useState(mockRankings);
  const [records, setRecords] = useState(mockIncentiveRecords);
  const [showConfigDialog, setShowConfigDialog] = useState(false);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [selectedWinners, setSelectedWinners] = useState<string[]>([]);
  
  const [incentiveConfig, setIncentiveConfig] = useState({
    type: "points",
    completionThreshold: 2000,
    accuracyThreshold: 95,
    points: 500,
  });

  const handleDistribute = () => {
    if (selectedWinners.length === 0) {
      toast.error("请选择获奖人员");
      return;
    }

    // 创建奖励记录
    const newRecords = selectedWinners.map((name, index) => ({
      id: `INC${String(records.length + index + 1).padStart(3, '0')}`,
      recipient: name,
      type: incentiveConfig.type === "points" ? "积分" : "荣誉",
      amount: incentiveConfig.type === "points" ? incentiveConfig.points : 1,
      rule: "管理员手动发放",
      time: new Date().toISOString().split('T')[0],
      status: "已发放",
    }));

    setRecords([...newRecords, ...records]);
    setSelectedWinners([]);
    setShowConfigDialog(false);
    toast.success(`已向 ${selectedWinners.length} 名标注员发放奖励`);
  };

  const handleRetry = (recordId: string) => {
    setRecords(records.map(r =>
      r.id === recordId ? { ...r, status: "已发放" } : r
    ));
    toast.success("奖励重新发放成功");
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-400 to-yellow-600";
      case 2:
        return "bg-gradient-to-r from-gray-300 to-gray-500";
      case 3:
        return "bg-gradient-to-r from-orange-400 to-orange-600";
      default:
        return "bg-gray-400";
    }
  };

  const qualifiedCount = rankings.filter(r => r.qualified).length;

  // 自动匹配达标人员
  const autoSelectWinners = () => {
    const qualified = rankings
      .filter(r => r.completed >= incentiveConfig.completionThreshold && r.accuracy >= incentiveConfig.accuracyThreshold)
      .map(r => r.name);
    setSelectedWinners(qualified);
    toast.success(`已自动匹配 ${qualified.length} 名达标人员`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* 周期选择 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>激励管理</CardTitle>
            <Tabs value={period} onValueChange={setPeriod}>
              <TabsList>
                <TabsTrigger value="day">日榜</TabsTrigger>
                <TabsTrigger value="week">周榜</TabsTrigger>
                <TabsTrigger value="month">月榜</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧效能排名榜 */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
                效能排名榜
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {rankings.map((person) => (
                  <div
                    key={person.rank}
                    className={`p-4 rounded-lg border ${
                      person.qualified ? "border-green-200 bg-green-50" : "border-gray-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className={`h-12 w-12 rounded-full flex items-center justify-center font-bold text-white ${getRankColor(
                            person.rank
                          )}`}
                        >
                          {person.rank <= 3 ? (
                            <Star className="h-6 w-6" fill="white" />
                          ) : (
                            person.rank
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-lg">{person.name}</p>
                            {person.qualified && (
                              <Badge className="bg-green-600">达标</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                            <span>完成量: {person.completed.toLocaleString()}</span>
                            <span>准确率: {person.accuracy}%</span>
                            <span>效率: {person.efficiency}%</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">
                          {person.score}
                        </div>
                        <p className="text-xs text-gray-500">综合得分</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 右侧奖励发布面板 */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="h-5 w-5 mr-2 text-orange-500" />
                奖励发布
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Dialog open={showConfigDialog} onOpenChange={setShowConfigDialog}>
                <DialogTrigger asChild>
                  <Button className="w-full mb-4">
                    <Send className="h-4 w-4 mr-2" />
                    配置并发放奖励
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>配置奖励规则</DialogTitle>
                    <DialogDescription>
                      设置发放条件,系统将自动匹配达标人员
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>奖励类型</Label>
                      <Select
                        value={incentiveConfig.type}
                        onValueChange={(value) =>
                          setIncentiveConfig({ ...incentiveConfig, type: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="points">积分奖励</SelectItem>
                          <SelectItem value="honor">荣誉称号</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>完成量阈值</Label>
                      <Input
                        type="number"
                        value={incentiveConfig.completionThreshold}
                        onChange={(e) =>
                          setIncentiveConfig({
                            ...incentiveConfig,
                            completionThreshold: parseInt(e.target.value),
                          })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>准确率阈值 (%)</Label>
                      <Input
                        type="number"
                        value={incentiveConfig.accuracyThreshold}
                        onChange={(e) =>
                          setIncentiveConfig({
                            ...incentiveConfig,
                            accuracyThreshold: parseInt(e.target.value),
                          })
                        }
                      />
                    </div>

                    {incentiveConfig.type === "points" && (
                      <div className="space-y-2">
                        <Label>奖励积分</Label>
                        <Input
                          type="number"
                          value={incentiveConfig.points}
                          onChange={(e) =>
                            setIncentiveConfig({
                              ...incentiveConfig,
                              points: parseInt(e.target.value),
                            })
                          }
                        />
                      </div>
                    )}

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-sm text-blue-900 mb-2">
                        匹配到 <span className="font-bold">{qualifiedCount}</span> 名达标人员
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={autoSelectWinners}
                      >
                        自动选择达标人员
                      </Button>
                    </div>

                    <div className="space-y-2">
                      <Label>选择获奖人员</Label>
                      <div className="border rounded-lg p-3 max-h-[200px] overflow-y-auto space-y-2">
                        {rankings.map((person) => (
                          <div key={person.name} className="flex items-center space-x-2">
                            <Checkbox
                              id={person.name}
                              checked={selectedWinners.includes(person.name)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedWinners([...selectedWinners, person.name]);
                                } else {
                                  setSelectedWinners(
                                    selectedWinners.filter((n) => n !== person.name)
                                  );
                                }
                              }}
                            />
                            <label
                              htmlFor={person.name}
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex-1"
                            >
                              {person.name}
                              {person.qualified && (
                                <Badge variant="secondary" className="ml-2 text-xs">
                                  达标
                                </Badge>
                              )}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <DialogFooter>
                    <Button variant="outline" onClick={() => setShowConfigDialog(false)}>
                      取消
                    </Button>
                    <Button onClick={handleDistribute}>
                      一键发放 ({selectedWinners.length})
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">本期统计</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">达标人数</span>
                      <span className="font-medium">{qualifiedCount} 人</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">已发放奖励</span>
                      <span className="font-medium">
                        {records.filter(r => r.status === "已发放").length} 次
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">待发放奖励</span>
                      <span className="font-medium text-orange-600">
                        {records.filter(r => r.status === "待发放").length} 次
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-900">激励效果</span>
                  </div>
                  <p className="text-xs text-blue-700">
                    本月平均标注效率提升 15%,准确率提升 3%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 奖励记录列表 */}
      <Card>
        <CardHeader>
          <CardTitle>奖励记录</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>奖励编号</TableHead>
                <TableHead>获奖人</TableHead>
                <TableHead>奖励类型</TableHead>
                <TableHead>奖励额度</TableHead>
                <TableHead>发放规则</TableHead>
                <TableHead>发放时间</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {records.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-medium">{record.id}</TableCell>
                  <TableCell>{record.recipient}</TableCell>
                  <TableCell>
                    <Badge variant={record.type === "积分" ? "default" : "secondary"}>
                      {record.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {record.type === "积分" ? `${record.amount} 积分` : record.amount === 1 ? "优秀标注员" : ""}
                  </TableCell>
                  <TableCell>{record.rule}</TableCell>
                  <TableCell>{record.time}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        record.status === "已发放"
                          ? "default"
                          : record.status === "待发放"
                          ? "secondary"
                          : "destructive"
                      }
                    >
                      {record.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedRecord(record);
                          setShowDetailDialog(true);
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      {record.status === "发放失败" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRetry(record.id)}
                        >
                          重试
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

      {/* 详情对话框 */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>奖励详情 - {selectedRecord?.id}</DialogTitle>
          </DialogHeader>

          {selectedRecord && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">获奖人</p>
                  <p className="font-medium">{selectedRecord.recipient}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">奖励类型</p>
                  <Badge variant={selectedRecord.type === "积分" ? "default" : "secondary"}>
                    {selectedRecord.type}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">发放时间</p>
                  <p className="font-medium">{selectedRecord.time}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">状态</p>
                  <Badge variant={selectedRecord.status === "已发放" ? "default" : "secondary"}>
                    {selectedRecord.status}
                  </Badge>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">达标数据</p>
                <div className="bg-gray-50 rounded-lg p-3 text-sm">
                  <p>完成量: 2500 条</p>
                  <p>准确率: 98%</p>
                  <p>综合得分: 97</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">发放记录</p>
                <div className="border rounded-lg p-3 text-sm">
                  <p>发放方式: 系统自动发放</p>
                  <p>通知状态: 已推送</p>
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
