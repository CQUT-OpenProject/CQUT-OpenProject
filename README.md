![仓库封面](./.github/assets/repository-cover.svg)

## 环境要求

- **Node.js** 20.x 或更高版本
- **pnpm** 10.x 或更高版本
- **Vite+ (vp)** 全局命令行工具

## 本地开发与构建

> [!IMPORTANT]
> 本项目使用 **Vite+** 作为统一构建工具链。请避免直接使用 `pnpm` / `npm` 进行包的添加、删除或执行测试，所有操作均通过全局 `vp` CLI 完成。

### 1. 安装依赖

```bash
vp install
```

### 2. 启动开发服务器

启动本地 Astro 开发服务器：

```bash
vp dev
```

启动后可在浏览器中访问 `http://localhost:4321/` 进行预览。

### 3. 代码质量检查与格式化

在提交代码之前，请运行以下命令，对项目进行 TypeScript 类型检查、格式化检查与 Linters 审计：

```bash
vp check
```

### 4. 运行单元测试

运行基于 Vitest 构建的测试套件：

```bash
vp test
```

### 5. 生产环境构建

将项目静态输出到 `dist/` 目录：

```bash
vp build
```

构建完成后，可以通过以下命令预览生产环境打包效果：

```bash
vp preview
```

## 许可证

本项目基于 [MIT](/LICENSE) 协议开源。
