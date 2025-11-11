import React, { useState, useRef, useEffect } from "react";
import axios from 'axios';
// Website Templates
// const websiteTemplates = {
//   'landing': `
//     <div style="font-family: -apple-system, sans-serif; margin: 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh;">
//       <nav style="padding: 20px 50px; display: flex; justify-content: space-between; align-items: center; color: white;">
//         <h1 style="font-size: 24px;">SaaS Product</h1>
//         <div style="display: flex; gap: 30px;">
//           <a href="#" style="color: white; text-decoration: none;">Features</a>
//           <a href="#" style="color: white; text-decoration: none;">Pricing</a>
//           <a href="#" style="color: white; text-decoration: none;">Contact</a>
//         </div>
//       </nav>
//       <div style="text-align: center; padding: 100px 20px; color: white;">
//         <h1 style="font-size: 56px; margin-bottom: 20px;">Transform Your Business</h1>
//         <p style="font-size: 24px; margin-bottom: 40px;">The all-in-one solution for modern teams</p>
//         <button style="background: white; color: #667eea; padding: 16px 32px; border: none; border-radius: 50px; font-size: 18px; font-weight: 600; cursor: pointer;">Get Started Free</button>
//       </div>
//     </div>
//   `,
//   'portfolio': `
//     <div style="font-family: -apple-system, sans-serif; margin: 0; background: #1a1a1a; color: white; min-height: 100vh;">
//       <header style="padding: 30px 50px; text-align: center;">
//         <h1 style="font-size: 48px; margin-bottom: 10px;">John Doe</h1>
//         <p style="font-size: 20px; color: #888;">Professional Photographer</p>
//       </header>
//       <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; padding: 50px;">
//         <div style="height: 300px; background: #333; border-radius: 10px;"></div>
//         <div style="height: 300px; background: #333; border-radius: 10px;"></div>
//         <div style="height: 300px; background: #333; border-radius: 10px;"></div>
//         <div style="height: 300px; background: #333; border-radius: 10px;"></div>
//       </div>
//     </div>
//   `,
//   'ecommerce': `
//     <div style="font-family: -apple-system, sans-serif; margin: 0; background: #f5f5f5; min-height: 100vh; padding: 50px;">
//       <div style="max-width: 1200px; margin: 0 auto; background: white; border-radius: 20px; padding: 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 40px;">
//         <div style="background: #f0f0f0; border-radius: 15px; height: 500px;"></div>
//         <div>
//           <h1 style="font-size: 36px; margin-bottom: 20px;">Premium Wireless Headphones</h1>
//           <p style="font-size: 32px; color: #667eea; font-weight: 600; margin-bottom: 20px;">$299.99</p>
//           <p style="color: #666; line-height: 1.6; margin-bottom: 30px;">Experience crystal-clear audio with our premium wireless headphones. Features include noise cancellation, 30-hour battery life, and premium comfort.</p>
//           <button style="background: #667eea; color: white; padding: 16px 40px; border: none; border-radius: 10px; font-size: 18px; font-weight: 600; cursor: pointer; width: 100%;">Add to Cart</button>
//         </div>
//       </div>
//     </div>
//   `,
//   'restaurant': `
//     <div style="font-family: -apple-system, sans-serif; margin: 0; background: #2d1810; color: white; min-height: 100vh;">
//       <header style="text-align: center; padding: 60px 20px; background: #1a0f08;">
//         <h1 style="font-size: 48px; margin-bottom: 10px;">La Cuisine</h1>
//         <p style="font-size: 20px; color: #d4a373;">Fine Dining Experience</p>
//       </header>
//       <div style="max-width: 800px; margin: 50px auto; padding: 20px;">
//         <h2 style="font-size: 32px; margin-bottom: 30px; color: #d4a373;">Menu</h2>
//         <div style="margin-bottom: 30px; padding-bottom: 20px; border-bottom: 1px solid #444;">
//           <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
//             <h3 style="font-size: 20px;">Grilled Salmon</h3>
//             <span style="color: #d4a373; font-weight: 600;">$28</span>
//           </div>
//           <p style="color: #aaa; font-size: 14px;">Fresh Atlantic salmon with seasonal vegetables</p>
//         </div>
//         <div style="margin-bottom: 30px; padding-bottom: 20px; border-bottom: 1px solid #444;">
//           <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
//             <h3 style="font-size: 20px;">Beef Tenderloin</h3>
//             <span style="color: #d4a373; font-weight: 600;">$35</span>
//           </div>
//           <p style="color: #aaa; font-size: 14px;">Premium cut with truffle mashed potatoes</p>
//         </div>
//       </div>
//     </div>
//   `
// };

// Example Prompts Data
const examplePrompts = [
  { icon: "🚀", text: "Create a landing page for a SaaS product" },
  { icon: "📸", text: "Portfolio website for a photographer" },
  { icon: "🛒", text: "E-commerce product page" },
  { icon: "🍽️", text: "Restaurant menu website" },
];

const AIWebsiteBuilder = () => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const contentAreaRef = useRef(null);
  const textareaRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (contentAreaRef.current) {
      contentAreaRef.current.scrollTop = contentAreaRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [inputValue]);

  // const getTemplate = (input) => {
  //   const lowerInput = input.toLowerCase();
  //   if (lowerInput.includes('portfolio') || lowerInput.includes('photographer')) {
  //     return websiteTemplates.portfolio;
  //   } else if (lowerInput.includes('ecommerce') || lowerInput.includes('product') || lowerInput.includes('shop')) {
  //     return websiteTemplates.ecommerce;
  //   } else if (lowerInput.includes('restaurant') || lowerInput.includes('menu') || lowerInput.includes('food')) {
  //     return websiteTemplates.restaurant;
  //   }
  //   return websiteTemplates.landing;
  // };

  const handleGenerate = async () => {
    if (!inputValue.trim()) {
      alert("Please enter a description");
      return;
    }

    setShowWelcome(false);

    const userMessage = {
      type: "user",
      content: inputValue,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    // setInputValue('');

    // Simulate AI response
    // setTimeout(() => {
    //   const template = getTemplate(inputValue);
    //   const aiMessage = {
    //     type: 'ai',
    //     content: inputValue,
    //     template: template
    //   };

    //   setMessages(prev => [...prev, aiMessage]);
    //   setIsLoading(false);
    // }, 2000);
    const res = await axios.get(`http://localhost:3000?query=${inputValue}`);
    console.log(res)
    if (res.status === 200) {
    
      const template = await axios.get("http://localhost:3000/index.html")
      console.log(template)
      const aiMessage = {
        type: "ai",
        content: inputValue,
        template: template.data,
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  const usePrompt = (promptText) => {
    setInputValue(promptText);
    setTimeout(handleGenerate, 100);
  };

  const resetChat = () => {
    setMessages([]);
    setShowWelcome(true);
    setInputValue("");
  };

  const openInNewTab = (template) => {
    const newWindow = window.open();
    newWindow.document.write(template);
    newWindow.document.close();
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
        backgroundColor: "#f5f5f5",
        color: "#2d3748",
      }}
    >
      {/* Navigation Bar */}
      <nav
        style={{
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e2e8f0",
          padding: "12px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
          zIndex: 100,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              fontSize: "20px",
              fontWeight: 700,
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              cursor: "pointer",
            }}
          >
            AI Builder
          </div>
          <ul
            style={{
              display: "flex",
              gap: "20px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            <li
              style={{ color: "#4a5568", fontSize: "14px", cursor: "pointer" }}
            >
              Home
            </li>
            <li
              style={{ color: "#4a5568", fontSize: "14px", cursor: "pointer" }}
            >
              Templates
            </li>
            <li
              style={{ color: "#4a5568", fontSize: "14px", cursor: "pointer" }}
            >
              Examples
            </li>
            <li
              style={{ color: "#4a5568", fontSize: "14px", cursor: "pointer" }}
            >
              Help
            </li>
          </ul>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <button
            onClick={resetChat}
            style={{
              padding: "8px 16px",
              backgroundColor: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            + New Chat
          </button>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            U
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <div
          ref={contentAreaRef}
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Welcome Screen */}
          {showWelcome && (
            <div
              style={{
                maxWidth: "700px",
                textAlign: "center",
                padding: "60px 20px",
              }}
            >
              <h1
                style={{
                  fontSize: "36px",
                  fontWeight: 700,
                  marginBottom: "16px",
                  background: "linear-gradient(135deg, #667eea, #764ba2)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                What would you like to build today?
              </h1>
              <p
                style={{
                  fontSize: "18px",
                  color: "#718096",
                  marginBottom: "40px",
                }}
              >
                Describe your website idea and I'll design it for you
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "15px",
                  marginTop: "30px",
                }}
              >
                {examplePrompts.map((prompt, index) => (
                  <div
                    key={index}
                    onClick={() => usePrompt(prompt.text)}
                    style={{
                      background: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      padding: "20px",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#667eea";
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow =
                        "0 4px 12px rgba(102, 126, 234, 0.15)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#e2e8f0";
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <div style={{ fontSize: "24px", marginBottom: "10px" }}>
                      {prompt.icon}
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        color: "#4a5568",
                        fontWeight: 500,
                      }}
                    >
                      {prompt.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Generated Content */}
          {!showWelcome && (
            <div style={{ width: "100%", maxWidth: "1200px" }}>
              {messages.map((message, index) => (
                <div key={index} style={{ marginBottom: "30px" }}>
                  {message.type === "user" ? (
                    <div
                      style={{
                        background: "white",
                        border: "1px solid #e2e8f0",
                        borderRadius: "12px",
                        padding: "15px 20px",
                        marginBottom: "20px",
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                      }}
                    >
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          background:
                            "linear-gradient(135deg, #667eea, #764ba2)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "white",
                          fontWeight: 600,
                          flexShrink: 0,
                        }}
                      >
                        U
                      </div>
                      <div style={{ color: "#2d3748", fontSize: "15px" }}>
                        {message.content}
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{
                        background: "white",
                        border: "1px solid #e2e8f0",
                        borderRadius: "12px",
                        padding: "20px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          marginBottom: "15px",
                        }}
                      >
                        <div
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background:
                              "linear-gradient(135deg, #48bb78, #38a169)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                            fontWeight: 600,
                            flexShrink: 0,
                          }}
                        >
                          AI
                        </div>
                        <div style={{ fontWeight: 600, color: "#2d3748" }}>
                          AI Builder
                        </div>
                      </div>
                      <div>
                        I've created a website based on your description. Here's
                        the preview:
                      </div>
                      <div
                        style={{
                          background: "#f7fafc",
                          border: "2px solid #e2e8f0",
                          borderRadius: "12px",
                          padding: "20px",
                          marginTop: "15px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "15px",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "14px",
                              fontWeight: 600,
                              color: "#4a5568",
                            }}
                          >
                            Live Preview
                          </div>
                          <div style={{ display: "flex", gap: "10px" }}>
                            <button
                              onClick={() => openInNewTab(message.template)}
                              style={{
                                padding: "6px 12px",
                                backgroundColor: "#667eea",
                                color: "white",
                                border: "none",
                                borderRadius: "6px",
                                fontSize: "12px",
                                cursor: "pointer",
                              }}
                            >
                              Open in New Tab
                            </button>
                            <button
                              onClick={() => alert("Code editing feature")}
                              style={{
                                padding: "6px 12px",
                                backgroundColor: "#667eea",
                                color: "white",
                                border: "none",
                                borderRadius: "6px",
                                fontSize: "12px",
                                cursor: "pointer",
                              }}
                            >
                              Edit Code
                            </button>
                          </div>
                        </div>
                        <iframe
                          srcDoc={message.template}
                          style={{
                            width: "100%",
                            height: "500px",
                            border: "1px solid #cbd5e0",
                            borderRadius: "8px",
                            background: "white",
                          }}
                          title="Website Preview"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Loading Animation */}
              {isLoading && (
                <div style={{ padding: "20px", textAlign: "center" }}>
                  <div style={{ display: "inline-flex", gap: "8px" }}>
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          backgroundColor: "#667eea",
                          animation: `loading 1.4s infinite ease-in-out both`,
                          animationDelay: `${-0.32 + i * 0.16}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input Area */}
        <div
          style={{
            padding: "20px",
            background: "white",
            borderTop: "1px solid #e2e8f0",
            boxShadow: "0 -2px 10px rgba(0, 0, 0, 0.05)",
          }}
        >
          <div
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              display: "flex",
              gap: "12px",
              alignItems: "flex-end",
            }}
          >
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                background: "#f7fafc",
                border: "2px solid #e2e8f0",
                borderRadius: "12px",
                padding: "12px 16px",
                transition: "all 0.2s ease",
              }}
            >
              <textarea
                ref={textareaRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Describe the website you want to create..."
                style={{
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  resize: "none",
                  fontSize: "15px",
                  color: "#2d3748",
                  fontFamily: "inherit",
                  minHeight: "24px",
                  maxHeight: "200px",
                }}
                rows={1}
              />
            </div>
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              style={{
                padding: "12px 24px",
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "15px",
                fontWeight: 600,
                cursor: isLoading ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                opacity: isLoading ? 0.5 : 1,
              }}
            >
              <span>Generate</span>
              <span>✨</span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes loading {
          0%, 80%, 100% {
            transform: scale(0);
          }
          40% {
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default AIWebsiteBuilder;
