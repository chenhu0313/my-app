pipeline {
    // 在任何可用的 Jenkins 节点（机器）上运行
    agent any

    // 声明使用的工具（需要在全局工具配置里配置好）
    tools {
        nodejs 'NodeJS-18'   // ← 改成你在"全局工具配置"里填的 Node.js 名称
    }

    // 定义流水线的各个阶段
    stages {
        stage('拉取代码') {
            steps {
                // 从 GitHub 拉取代码
                git branch: 'main',   // ← 改成你的分支名（main 或 master）
                    url: 'https://github.com/chenhu0313/my-app.git'   // ← 改成你的仓库地址
            }
        }

        stage('安装依赖') {
            steps {
                // Windows 下用 bat（批处理）执行命令
                bat 'npm install --registry=https://registry.npmmirror.com'
            }
        }

        stage('打包构建') {
            steps {
                bat 'npm run build'
            }
        }

        stage('部署到本地 Nginx') {
            steps {
                bat '''
                    @echo off
                    echo 开始部署...
                    
                    REM 清空旧的部署文件
                    if exist "D:\\dev\\nginx\\html\\my-project" (
                        rmdir /s /q "D:\\dev\\nginx\\html\\my-project"
                    )
                    
                    REM 创建新的部署目录
                    mkdir "D:\\dev\\nginx\\html\\my-project"
                    
                    REM 复制构建产物（Vue/React 默认是 dist 目录）
                    xcopy /e /i "dist" "D:\\dev\\nginx\\html\\my-project"
                    
                    echo 部署完成！
                '''
            }
        }
    }
}