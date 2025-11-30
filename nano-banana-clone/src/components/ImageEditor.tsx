"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Zap, MessageSquare, Image as ImageIcon } from "lucide-react";

interface AnalysisResult {
  id: string;
  originalImage: string;
  generatedImage?: string; // 新增：生成的图片
  analysis: string;
  prompt: string;
}

export default function ImageEditor() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[]>([]);
  const [demoMode, setDemoMode] = useState(true); // 启用演示模式

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.size <= 50 * 1024 * 1024) { // 50MB limit
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;

        // 压缩图片以减少数据大小
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');

          // 设置最大尺寸
          const MAX_WIDTH = 1024;
          const MAX_HEIGHT = 1024;

          let { width, height } = img;

          // 计算新尺寸
          if (width > height) {
            if (width > MAX_WIDTH) {
              height = (height * MAX_WIDTH) / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width = (width * MAX_HEIGHT) / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;

          // 绘制并压缩
          ctx?.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.8);

          console.log('Original size:', result.length, 'Compressed size:', compressedDataUrl.length);
          setUploadedImage(compressedDataUrl);
        };
        img.src = result;
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please select an image smaller than 50MB');
    }
  };

  const handleGenerate = async () => {
    if (!uploadedImage || !prompt.trim()) {
      alert("Please upload an image and enter a prompt");
      return;
    }

    setIsGenerating(true);

    try {
      if (demoMode) {
        // 演示模式：生成模拟编辑结果
        console.log("Running in demo mode - generating mock edited image");

        // 模拟API延迟
        await new Promise(resolve => setTimeout(resolve, 3000));

        // 生成一个模拟的编辑后图片（在真实情况下，这会是Gemini生成的新图片）
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();

        const mockResult = await new Promise<AnalysisResult>((resolve) => {
          img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;

            // 绘制原图
            ctx?.drawImage(img, 0, 0);

            // 添加一些模拟的编辑效果（示例：添加滤镜效果）
            if (ctx) {
              const promptLower = prompt.toLowerCase();

              // 重置混合模式
              ctx.globalCompositeOperation = 'source-over';

              // 根据提示词应用不同的编辑效果
              if (promptLower.includes('warm') || promptLower.includes('golden') || promptLower.includes('sunset')) {
                // 暖色调效果
                ctx.globalCompositeOperation = 'multiply';
                ctx.fillStyle = 'rgba(255, 200, 100, 0.3)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                ctx.globalCompositeOperation = 'overlay';
                ctx.fillStyle = 'rgba(255, 150, 0, 0.2)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

              } else if (promptLower.includes('cool') || promptLower.includes('blue') || promptLower.includes('cold')) {
                // 冷色调效果
                ctx.globalCompositeOperation = 'multiply';
                ctx.fillStyle = 'rgba(100, 150, 255, 0.25)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                ctx.globalCompositeOperation = 'overlay';
                ctx.fillStyle = 'rgba(0, 100, 200, 0.15)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

              } else if (promptLower.includes('dark') || promptLower.includes('dramatic') || promptLower.includes('moody')) {
                // 暗化和戏剧化效果
                ctx.globalCompositeOperation = 'multiply';
                ctx.fillStyle = 'rgba(80, 80, 120, 0.4)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // 增加对比度效果
                ctx.globalCompositeOperation = 'overlay';
                ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

              } else if (promptLower.includes('bright') || promptLower.includes('vibrant') || promptLower.includes('saturated')) {
                // 明亮和鲜艳效果
                ctx.globalCompositeOperation = 'overlay';
                ctx.fillStyle = 'rgba(255, 255, 200, 0.2)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                ctx.globalCompositeOperation = 'color-dodge';
                ctx.fillStyle = 'rgba(255, 200, 150, 0.1)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

              } else if (promptLower.includes('vintage') || promptLower.includes('retro') || promptLower.includes('sepia')) {
                // 复古/棕褐色效果
                ctx.globalCompositeOperation = 'multiply';
                ctx.fillStyle = 'rgba(200, 180, 140, 0.4)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                ctx.globalCompositeOperation = 'overlay';
                ctx.fillStyle = 'rgba(150, 100, 50, 0.3)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

              } else if (promptLower.includes('black') && promptLower.includes('white')) {
                // 黑白效果
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const data = imageData.data;

                for (let i = 0; i < data.length; i += 4) {
                  const gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
                  data[i] = gray;     // red
                  data[i + 1] = gray; // green
                  data[i + 2] = gray; // blue
                }

                ctx.putImageData(imageData, 0, 0);

              } else {
                // 默认艺术效果
                ctx.globalCompositeOperation = 'overlay';
                ctx.fillStyle = 'rgba(150, 100, 200, 0.15)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
              }
            }

            const generatedImageUrl = canvas.toDataURL('image/jpeg', 0.9);

            const mockAnalyses = {
              warm: "Applied warm golden hour enhancement with rich orange and yellow tones. The image now has a cozy, inviting atmosphere with enhanced warmth and depth.",
              cool: "Applied cool blue tone filter to create a serene, calming effect. The cooler color palette enhances the peaceful and refreshing mood of the scene.",
              dark: "Enhanced dramatic lighting with deeper shadows and increased contrast. The darker tones add mystery, depth and emotional intensity to the composition.",
              bright: "Boosted brightness and saturation to create a more vibrant, lively appearance. The enhanced colors make the image more eye-catching and energetic.",
              vintage: "Applied vintage sepia filter for a nostalgic, retro aesthetic. The warm brown tones and classic film look give the image a timeless quality.",
              blackwhite: "Converted to classic black and white with optimized contrast. The monochrome treatment emphasizes texture, composition and emotional impact.",
              default: "Applied artistic color grading to enhance visual appeal. The subtle adjustments create a more professional, polished look with improved color balance."
            };

            const promptLower = prompt.toLowerCase();
            let selectedAnalysis = mockAnalyses.default;

            if (promptLower.includes('warm') || promptLower.includes('golden') || promptLower.includes('sunset')) {
              selectedAnalysis = mockAnalyses.warm;
            } else if (promptLower.includes('cool') || promptLower.includes('blue') || promptLower.includes('cold')) {
              selectedAnalysis = mockAnalyses.cool;
            } else if (promptLower.includes('dark') || promptLower.includes('dramatic') || promptLower.includes('moody')) {
              selectedAnalysis = mockAnalyses.dark;
            } else if (promptLower.includes('bright') || promptLower.includes('vibrant') || promptLower.includes('saturated')) {
              selectedAnalysis = mockAnalyses.bright;
            } else if (promptLower.includes('vintage') || promptLower.includes('retro') || promptLower.includes('sepia')) {
              selectedAnalysis = mockAnalyses.vintage;
            } else if (promptLower.includes('black') && promptLower.includes('white')) {
              selectedAnalysis = mockAnalyses.blackwhite;
            }

            resolve({
              id: Date.now().toString(),
              originalImage: uploadedImage,
              generatedImage: generatedImageUrl,
              analysis: selectedAnalysis,
              prompt: prompt,
            });
          };
          img.src = uploadedImage;
        });

        setAnalysisResults(prev => [mockResult, ...prev]);

      } else {
        // 真实API模式
        console.log("Making API request with:", {
          hasImage: !!uploadedImage,
          prompt: prompt.trim(),
          imageSize: uploadedImage.length
        });

        // 检查图片大小（压缩后应该更小）
        if (uploadedImage.length > 5 * 1024 * 1024) { // 5MB limit for fetch
          throw new Error("Compressed image is still too large. Please use a smaller image.");
        }

        // 创建带超时的fetch请求
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000); // 30秒超时

        const response = await fetch("/api/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            image: uploadedImage,
            prompt: prompt.trim(),
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        console.log("Response status:", response.status);

        const data = await response.json();
        console.log("Response data:", data);

        if (!response.ok) {
          throw new Error(data.error || `HTTP ${response.status}: ${response.statusText}`);
        }

        const newResult: AnalysisResult = {
          id: Date.now().toString(),
          originalImage: data.originalImage || uploadedImage,
          generatedImage: data.generatedImage, // 从API获取生成的图片
          analysis: data.analysis || data.result || "Generation completed",
          prompt: prompt,
        };

        setAnalysisResults(prev => [newResult, ...prev]);
      }

    } catch (error) {
      console.error("Analysis error:", error);
      if (error instanceof TypeError && error.message.includes("Failed to fetch")) {
        alert(`Network error: Cannot connect to the API. Please check if the development server is running on the correct port.`);
      } else if (error instanceof DOMException && error.name === 'AbortError') {
        alert(`Request timed out: The analysis took too long. Please try with a smaller image or simpler prompt.`);
      } else {
        alert(`Analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="py-16 px-4 bg-white/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="bg-orange-100 text-orange-800 mb-4">Get Started</Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Try The AI Image Editor</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transform any photo with Gemini 2.5 Flash Image. Upload an image and describe your desired edits using natural language
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Prompt Engine */}
          <Card className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 border-orange-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">AI Image Editor</h3>
                <p className="text-gray-600">Transform images with AI-powered editing</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white">
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Image Editing
                </Button>
                <Button size="sm" variant="outline">
                  Style Transfer
                </Button>
              </div>

              <div className="bg-yellow-100 border border-yellow-200 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-yellow-800">Demo Mode</span>
                    <Badge className="bg-yellow-200 text-yellow-800 text-xs">Active</Badge>
                  </div>
                  <button
                    onClick={() => setDemoMode(!demoMode)}
                    className="text-xs text-yellow-700 underline hover:text-yellow-800"
                  >
                    {demoMode ? 'Switch to API' : 'Switch to Demo'}
                  </button>
                </div>
                <p className="text-xs text-yellow-700">
                  {demoMode
                    ? "Using mock analysis - no API calls or credits needed"
                    : "Using real Gemini API - requires credits"
                  }
                </p>
              </div>

              {/* Image Upload Area */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center relative">
                {uploadedImage ? (
                  <div className="relative">
                    <img src={uploadedImage} alt="Uploaded" className="max-w-full max-h-32 mx-auto rounded mb-3" />
                    <div className="flex justify-center space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setUploadedImage(null)}
                      >
                        Remove
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => document.getElementById('file-upload')?.click()}
                      >
                        Change
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="text-4xl mb-2">+</div>
                    <p className="text-sm text-gray-600">Add Image</p>
                    <p className="text-xs text-gray-500">Max 50MB</p>
                  </>
                )}
                <input
                  id="file-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className={uploadedImage ? "hidden" : "absolute inset-0 w-full h-full opacity-0 cursor-pointer"}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MessageSquare className="w-4 h-4 inline mr-1" />
                  Edit Prompt
                </label>
                <textarea
                  className="w-full p-3 border border-gray-300 rounded-lg resize-none"
                  rows={3}
                  placeholder="Make it warmer and more vibrant, add golden hour lighting, enhance colors..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
              </div>

              <Button
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-medium py-3"
                onClick={handleGenerate}
                disabled={isGenerating || !uploadedImage || !prompt.trim()}
              >
                <Zap className="w-4 h-4 mr-2" />
                {isGenerating ? "Editing..." : "Generate Now"}
              </Button>
            </div>
          </Card>

          {/* Output Gallery */}
          <Card className="p-6 bg-white border-gray-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                <ImageIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Generated Results</h3>
                <p className="text-gray-600">Your AI-edited images appear here instantly</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 min-h-[300px]">
              {analysisResults.length > 0 ? (
                <div className="space-y-4">
                  {analysisResults.map((result) => (
                    <div key={result.id} className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        {/* 原始图片 */}
                        <div>
                          <p className="text-xs text-gray-500 mb-2">Original Image</p>
                          <img src={result.originalImage} alt="Original" className="w-full h-32 object-cover rounded" />
                        </div>
                        {/* 生成的图片 */}
                        {result.generatedImage && (
                          <div>
                            <p className="text-xs text-gray-500 mb-2">Generated Result</p>
                            <img src={result.generatedImage} alt="Generated" className="w-full h-32 object-cover rounded" />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Prompt: {result.prompt}</p>
                        <p className="text-sm text-gray-800 leading-relaxed">{result.analysis}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gray-200 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-gray-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Ready for image editing</h4>
                  <p className="text-gray-600">Upload an image and describe your desired edits</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}