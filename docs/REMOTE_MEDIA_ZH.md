# 中文界面与远程图床指南（免本地存 1.87 GB）

本分支在原版 `Dsadd4/AgentFigureGallery` 基础上增加了：

1. **浏览器前端全面汉化 + 一键中/英切换**：默认显示简体中文，右上角点击 `EN / 中文` 可随时切换并记忆到 `localStorage`。
2. **远程图床按需加载**：无需将 1.87 GB 预览图全部下载到本地磁盘，浏览哪张图才实时加载哪张。
3. **预计算视觉特征缓存**：支持随索引分发 `data/visual_features_cache.json`，远程模式下依然能计算 `Taste Score` 排序。

---

## 一、快速配置远程图床

任选以下两种方式之一即可启用：

### 方式 1：配置文件（推荐）

在仓库根目录创建 `.agentfiguregallery/config.json`（已被 `.gitignore` 忽略）：

```json
{
  "remote_media_base": "https://raw.githubusercontent.com/<你的用户名>/AgentFigureGallery/main",
  "prefer_remote_media": false
}
```

- `prefer_remote_media: false`（默认）：本地有图优先走本地 `/media`，本地缺失时自动回退到远程图床。
- `prefer_remote_media: true`：只要配置了 `remote_media_base`，强制所有预览图都走远程图床加载。

### 方式 2：环境变量

```bash
export AFG_REMOTE_MEDIA_BASE="https://hf-mirror.com/datasets/<你的用户名>/<仓库名>/resolve/main"
# 可选：强制优先使用远程图床
export AFG_PREFER_REMOTE_MEDIA=1
```

---

## 二、3 步云端零流量同步 16,341 张完整图库到 Hugging Face

如果你想解锁全部 **16,341 张** Nature 风格参考图，但不想耗费本机流量下载/上传 1.87 GB，可以直接利用本仓库内置的 GitHub Actions 工作流在云端完成同步：

1. 在 Hugging Face 创建一个具备 **Write** 权限的 Access Token。
2. 打开你 GitHub 仓库的 **Settings → Secrets and variables → Actions**，新增名为 `HF_TOKEN` 的 Secret。
3. 打开仓库的 **Actions → Sync Full Public Figures to Hugging Face Dataset → Run workflow**，填写目标 Dataset ID（例如 `yourname/AgentFigureGallery-assets`）并运行。

同步完成后，把 `.agentfiguregallery/config.json` 中的 `remote_media_base` 改为：

```json
{
  "remote_media_base": "https://hf-mirror.com/datasets/yourname/AgentFigureGallery-assets/resolve/main",
  "prefer_remote_media": false
}
```

并将同步生成的 `data/reference_candidate_index.json` 与 `data/visual_features_cache.json` 放到本地仓库 `data/` 目录即可直接使用全部 16k+ 远程图库。
