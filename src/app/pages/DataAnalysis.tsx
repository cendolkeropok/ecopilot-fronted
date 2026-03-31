import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Download, TrendingUp, Users, CheckCircle2, Target } from "lucide-react";
import { toast } from "sonner";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const annotationData = [
  { name: "3月1日", 标注量: 1200, 质检量: 1000 },
  { name: "3月5日", 标注量: 1500, 质检量: 1300 },
  { name: "3月10日", 标注量: 1800, 质检量: 1600 },
  { name: "3月15日", 标注量: 2100, 质检量: 1900 },
  { name: "3月20日", 标注量: 2400, 质检量: 2200 },
];

const projectDistribution = [
  { name: "自动驾驶场景标注", value: 10000, color: "#3b82f6" },
  { name: "智能客服对话标注", value: 5000, color: "#8b5cf6" },
  { name: "医疗影像识别标注", value: 15000, color: "#10b981" },
];

const accuracyData = [
  { name: "自动驾驶", 准确率: 95 },
  { name: "智能客服", 准确率: 92 },
  { name: "医疗影像", 准确率: 98 },
];

const topAnnotators = [
  { rank: 1, name: "张三", completed: 2500, accuracy: 98, score: 95 },
  { rank: 2, name: "李四", completed: 2300, accuracy: 96, score: 92 },
  { rank: 3, name: "王五", completed: 2100, accuracy: 94, score: 88 },
  { rank: 4, name: "赵六", completed: 1900, accuracy: 95, score: 85 },
  { rank: 5, name: "钱七", completed: 1800, accuracy: 93, score: 82 },
];

export function DataAnalysis() {
  const [filterProject, setFilterProject] = useState("all");
  const [filterTime, setFilterTime] = useState("month");
  const [sortBy, setSortBy] = useState("score");

  const handleExport = () => {
    toast.success("报表导出中,请稍候...");
    setTimeout(() => {
      toast.success("报表导出成功");
    }, 2000);
  };

  const totalAnnotation = annotationData.reduce((sum, item) => sum + item.标注量, 0);
  const totalQC = annotationData.reduce((sum, item) => sum + item.质检量, 0);
  const avgAccuracy = (accuracyData.reduce((sum, item) => sum + item.准确率, 0) / accuracyData.length).toFixed(1);
  const avgCompletion = Math.round(totalAnnotation / topAnnotators.length);

  return (
    <div className="p-6 space-y-6">
      {/* 筛选栏 */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Select value={filterProject} onValueChange={setFilterProject}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="选择项目" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部项目</SelectItem>
                  <SelectItem value="proj1">自动驾驶场景标注</SelectItem>
                  <SelectItem value="proj2">智能客服对话标注</SelectItem>
                  <SelectItem value="proj3">医疗影像识别标注</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterTime} onValueChange={setFilterTime}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="时间范围" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">按天</SelectItem>
                  <SelectItem value="week">按周</SelectItem>
                  <SelectItem value="month">按月</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              导出报表
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* 统计面板 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              总标注量
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAnnotation.toLocaleString()}</div>
            <p className="text-xs text-green-600 mt-1">+12% 较上月</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
              <CheckCircle2 className="h-4 w-4 mr-2" />
              总质检量
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalQC.toLocaleString()}</div>
            <p className="text-xs text-green-600 mt-1">+8% 较上月</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
              <Target className="h-4 w-4 mr-2" />
              平均准确率
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgAccuracy}%</div>
            <p className="text-xs text-green-600 mt-1">+2.1% 较上月</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
              <Users className="h-4 w-4 mr-2" />
              人均完成量
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgCompletion.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">条/人</p>
          </CardContent>
        </Card>
      </div>

      {/* 图表区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 效率趋势 */}
        <Card>
          <CardHeader>
            <CardTitle>标注效率趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={annotationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="标注量" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="质检量" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 项目分布 */}
        <Card>
          <CardHeader>
            <CardTitle>标注量项目分布</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={projectDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {projectDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 准确率对比 */}
        <Card>
          <CardHeader>
            <CardTitle>项目质检通过率</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={accuracyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="准确率" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 标注员排名 */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>标注员效能排名</CardTitle>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="score">综合得分</SelectItem>
                  <SelectItem value="accuracy">准确率</SelectItem>
                  <SelectItem value="completed">完成量</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topAnnotators.map((annotator) => (
                <div
                  key={annotator.rank}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-white ${
                        annotator.rank === 1
                          ? "bg-yellow-500"
                          : annotator.rank === 2
                          ? "bg-gray-400"
                          : annotator.rank === 3
                          ? "bg-orange-600"
                          : "bg-gray-300"
                      }`}
                    >
                      {annotator.rank}
                    </div>
                    <div>
                      <p className="font-medium">{annotator.name}</p>
                      <p className="text-xs text-gray-500">
                        完成量: {annotator.completed.toLocaleString()} | 准确率: {annotator.accuracy}%
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{annotator.score}</p>
                    <p className="text-xs text-gray-500">综合得分</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
