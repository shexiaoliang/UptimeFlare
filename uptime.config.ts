// Don't edit this line
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  title: "She's Atlas · 服务监控状态",
  links: [
    { link: 'https://nav.789666888.xyz', label: '返回导航主站', highlight: true },
    { link: 'https://dev-nav.sxl1314.dpdns.org', label: '测试预览站' },
    { link: 'https://github.com/shexiaoliang/iori-nav', label: 'GitHub' },
  ],
}

const workerConfig: WorkerConfig = {
  monitors: [
    {
      id: 'nav_main',
      name: "She's Atlas · 导航主站",
      method: 'GET',
      target: 'https://nav.789666888.xyz',
      tooltip: '生产环境主导航站（master 分支）',
      statusPageLink: 'https://nav.789666888.xyz',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'nav_preview',
      name: "She's Atlas · 测试预览站",
      method: 'GET',
      target: 'https://dev-nav.sxl1314.dpdns.org',
      tooltip: '开发预览环境导航站（dev 分支）',
      statusPageLink: 'https://dev-nav.sxl1314.dpdns.org',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'xjtu_mail',
      name: '西安交通大学学生邮箱',
      method: 'GET',
      target: 'https://stu.xjtu.edu.cn/',
      tooltip: 'XJTU 官方学生邮箱入口',
      statusPageLink: 'https://stu.xjtu.edu.cn/',
      expectedCodes: [200, 301, 302],
      timeout: 10000,
    },
    {
      id: 'xjtu_lib',
      name: '西安交通大学图书馆',
      method: 'GET',
      target: 'http://www.lib.xjtu.edu.cn/',
      tooltip: 'XJTU 图书馆与数据库门户',
      statusPageLink: 'http://www.lib.xjtu.edu.cn/',
      expectedCodes: [200, 301, 302],
      timeout: 10000,
    },
    {
      id: 'overleaf',
      name: 'Overleaf LaTeX',
      method: 'GET',
      target: 'https://www.overleaf.com/',
      tooltip: '在线 LaTeX 论文协同编辑平台',
      statusPageLink: 'https://www.overleaf.com/',
      expectedCodes: [200, 301, 302],
      timeout: 10000,
    },
    {
      id: 'github',
      name: 'GitHub',
      method: 'GET',
      target: 'https://github.com/',
      tooltip: '代码托管与 Pages 自动部署源',
      statusPageLink: 'https://github.com/',
      expectedCodes: [200],
      timeout: 10000,
    },
  ],
  notification: {
    timeZone: 'Asia/Shanghai',
    gracePeriod: 5,
  },
}

const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
