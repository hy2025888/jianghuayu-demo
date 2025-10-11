import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center fade-in">
          <div className="mb-8">
            {/* 头像 */}
            <div className="mb-8">
              <Image
                src="/touxiang.jpg"
                alt="姜画羽头像"
                width={150}
                height={150}
                className="mx-auto rounded-full shadow-2xl hover-lift border-4 border-white dark:border-gray-700"
                priority
              />
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold gradient-text mb-4">
              姜画羽
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-6">
              前端开发工程师
            </p>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              6年+技术开发经验，专注于大型互联网产品研发与技术
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://github.com/hy2025888/jianghuayu-demo.git"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all duration-300 hover-lift"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>
            <div className="flex items-center text-gray-600 dark:text-gray-400">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.219-5.175 1.219-5.175s-.31-.619-.31-1.538c0-1.439.833-2.513 1.87-2.513.881 0 1.309.662 1.309 1.455 0 .887-.565 2.211-.857 3.434-.244 1.309.619 2.513 1.955 2.513 2.45 0 4.094-3.246 4.094-7.13 0-2.513-1.735-4.39-4.885-4.39-3.57 0-5.838 2.513-5.838 5.300 0 .844.138 1.26.619 1.26.199 0 .310-.062.415-.199.275-.359.689-1.733.689-2.969 0-1.344-.723-2.513-2.174-2.513-1.764 0-2.916 1.538-2.916 3.246 0 .887.310 1.528.310 1.528s-1.006 4.282-1.225 5.175c-.310 1.309-.048 3.434-.048 3.434C18.69 21.07 23.971 16.94 23.971 11.987 23.971 5.367 18.604.001 12.017.001z"/>
              </svg>
              微信: hy_18656775115
            </div>
          </div>
        </div>

        {/* 装饰性元素 */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
      </section>

      {/* Skills Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 slide-up">
            技术栈
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: "前端框架",
                skills: ["React", "Vue", "Next.js", "Nuxt.js"],
                icon: "⚛️"
              },
              {
                category: "编程语言",
                skills: ["TypeScript", "JavaScript", "HTML5", "CSS3"],
                icon: "💻"
              },
              {
                category: "开发工具",
                skills: ["Webpack", "Vite", "Git", "Docker"],
                icon: "🛠️"
              },
              {
                category: "UI框架",
                skills: ["Tailwind CSS", "Ant Design", "Element UI", "Material-UI"],
                icon: "🎨"
              },
              {
                category: "状态管理",
                skills: ["Redux", "Vuex", "Zustand", "Pinia"],
                icon: "📊"
              },
              {
                category: "测试工具",
                skills: ["Jest", "Cypress", "Testing Library", "Vitest"],
                icon: "🧪"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 p-6 rounded-xl hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
                  {item.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 slide-up">
            专业经验
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"></div>

            <div className="space-y-12">
              {[
                {
                  period: "2018 - 至今",
                  title: "6年+开发经验",
                  description: "专注于大型互联网产品研发与技术架构设计，负责前端技术选型与团队协作。"
                },
                {
                  period: "核心技能",
                  title: "大型应用架构设计",
                  description: "具备完整的前端工程化经验，从项目搭建到上线部署的全流程把控能力。"
                },
                {
                  period: "技术专长",
                  title: "现代技术栈精通",
                  description: "深度掌握 React、Vue、TypeScript 等主流技术，持续关注前端技术发展趋势。"
                }
              ].map((item, index) => (
                <div key={index} className="relative flex items-start slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className="absolute left-6 w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-gray-800"></div>
                  <div className="ml-16">
                    <div className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-1">
                      {item.period}
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 fade-in">
            联系我
          </h2>

          <p className="text-xl mb-12 opacity-90">
            欢迎交流技术话题，探讨前端发展趋势
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="https://github.com/hy2025888/jianghuayu-demo.git"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-8 py-4 bg-white text-gray-800 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-lift font-medium"
            >
              <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              访问 GitHub
            </a>

            <div className="flex items-center px-8 py-4 glass-effect rounded-lg">
              <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.219-5.175 1.219-5.175s-.31-.619-.31-1.538c0-1.439.833-2.513 1.87-2.513.881 0 1.309.662 1.309 1.455 0 .887-.565 2.211-.857 3.434-.244 1.309.619 2.513 1.955 2.513 2.45 0 4.094-3.246 4.094-7.13 0-2.513-1.735-4.39-4.885-4.39-3.57 0-5.838 2.513-5.838 5.300 0 .844.138 1.26.619 1.26.199 0 .310-.062.415-.199.275-.359.689-1.733.689-2.969 0-1.344-.723-2.513-2.174-2.513-1.764 0-2.916 1.538-2.916 3.246 0 .887.310 1.528.310 1.528s-1.006 4.282-1.225 5.175c-.310 1.309-.048 3.434-.048 3.434C18.69 21.07 23.971 16.94 23.971 11.987 23.971 5.367 18.604.001 12.017.001z"/>
              </svg>
              微信: hy_18656775115
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-center text-gray-400">
        <p>&copy; 2024 姜画羽. Built with Next.js & Tailwind CSS</p>
      </footer>
    </div>
  );
}
