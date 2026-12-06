// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "Research, industry and side projects. Cards with &quot;Details →&quot; open a full write-up with results and caveats; the rest link straight to the code.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Papers and research reports.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-notes",
          title: "notes",
          description: "Study notes I keep in Slite. A note appears here when I share it publicly there; they are working notes, not polished essays.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Updated 30 November 2026.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-efficientnet",
        
          title: "EfficientNet",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/efficientnet/";
          
        },
      },{id: "post-machine-learning-notes",
        
          title: "Machine Learning Notes",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/machine-learning-notes/";
          
        },
      },{id: "post-torch",
        
          title: "Torch",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/torch/";
          
        },
      },{id: "post-parameters-vs-nn-linear-vs-nn-embedding",
        
          title: "Parameters vs. nn.Linear vs. nn.Embedding",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/parameters-vs-nn-linear-vs-nn-embedding/";
          
        },
      },{id: "post-debugging-in-torch",
        
          title: "Debugging in Torch",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/debugging-in-torch/";
          
        },
      },{id: "post-batching-in-torch",
        
          title: "Batching in Torch",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/batching-in-torch/";
          
        },
      },{id: "post-c-stuff",
        
          title: "C++ Stuff",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/c-stuff/";
          
        },
      },{id: "post-information-island",
        
          title: "Information Island",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/information-island/";
          
        },
      },{id: "post-testing-code",
        
          title: "Testing Code",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/testing-code/";
          
        },
      },{id: "post-imc-task",
        
          title: "IMC Task",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/imc-task/";
          
        },
      },{id: "post-when-to-send-to-device",
        
          title: "When to Send to device  ?",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/when-to-send-to-device/";
          
        },
      },{id: "post-tracking-training-progress",
        
          title: "Tracking training progress",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/tracking-training-progress/";
          
        },
      },{id: "post-small-gpus-and-gradient-accumulation",
        
          title: "Small GPUs and Gradient Accumulation",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/small-gpus-and-gradient-accumulation/";
          
        },
      },{id: "post-shuffling-and-when-to-skip",
        
          title: "Shuffling and When to Skip",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/shuffling-and-when-to-skip/";
          
        },
      },{id: "post-datasets-and-dataloaders",
        
          title: "Datasets and Dataloaders",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/datasets-and-dataloaders/";
          
        },
      },{id: "post-tokenising-in-llms",
        
          title: "Tokenising in LLMs",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/tokenising-in-llms/";
          
        },
      },{id: "post-claude-code-overrides",
        
          title: "Claude code overrides",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/claude-code-overrides/";
          
        },
      },{id: "post-game-vibe-coding",
        
          title: "Game Vibe coding",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/game-vibe-coding/";
          
        },
      },{id: "post-mcp-project",
        
          title: "MCP Project",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mcp-project/";
          
        },
      },{id: "post-rag-and-mcp",
        
          title: "RAG and MCP",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/rag-and-mcp/";
          
        },
      },{id: "post-cs230-agents-prompts-rag",
        
          title: "CS230 : Agents, Prompts, RAG",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/cs230-agents-prompts-rag/";
          
        },
      },{id: "post-cs230-agentic-ai-design",
        
          title: "CS230 : Agentic AI -- Design",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/cs230-agentic-ai-design/";
          
        },
      },{id: "post-all-about-rooflines",
        
          title: "All About Rooflines",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/all-about-rooflines/";
          
        },
      },{id: "post-volatile",
        
          title: "volatile",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/volatile/";
          
        },
      },{id: "post-scaling-your-model-jax",
        
          title: "Scaling Your Model : JAX",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/scaling-your-model-jax/";
          
        },
      },{id: "post-optimisation-atoms",
        
          title: "Optimisation Atoms",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/optimisation-atoms/";
          
        },
      },{id: "post-false-sharing-of-cache-lines",
        
          title: "false sharing of cache lines",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/false-sharing-of-cache-lines/";
          
        },
      },{id: "post-cs230-ai-project-strategy",
        
          title: "CS230 : AI Project Strategy",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/cs230-ai-project-strategy/";
          
        },
      },{id: "post-ai-smart-home-ideas",
        
          title: "AI Smart Home Ideas",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/ai-smart-home-ideas/";
          
        },
      },{id: "post-bindu-abacus-ai",
        
          title: "Bindu Abacus.ai",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/bindu-abacus-ai/";
          
        },
      },{id: "post-random-notes",
        
          title: "Random Notes",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/random-notes/";
          
        },
      },{id: "post-jax",
        
          title: "JAX",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/jax/";
          
        },
      },{id: "post-state-of-affairs",
        
          title: "State of Affairs",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/state-of-affairs/";
          
        },
      },{id: "post-confusion",
        
          title: "confusion",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/confusion/";
          
        },
      },{id: "post-yolo",
        
          title: "YOLO",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/yolo/";
          
        },
      },{id: "post-object-detection-tasks",
        
          title: "Object Detection tasks",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/object-detection-tasks/";
          
        },
      },{id: "post-gradcam",
        
          title: "GradCAM",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/gradcam/";
          
        },
      },{id: "post-feature-pyramid-network",
        
          title: "Feature Pyramid Network",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/feature-pyramid-network/";
          
        },
      },{id: "post-efficientdet",
        
          title: "EfficientDet",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/efficientdet/";
          
        },
      },{id: "post-phrases",
        
          title: "Phrases",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/phrases/";
          
        },
      },{id: "post-knowledge-stuff",
        
          title: "Knowledge Stuff",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/knowledge-stuff/";
          
        },
      },{id: "post-selective-search",
        
          title: "Selective Search",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/selective-search/";
          
        },
      },{id: "post-rcnn-region-proposal-cnn",
        
          title: "RCNN : Region Proposal CNN",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/rcnn-region-proposal-cnn/";
          
        },
      },{id: "post-faster-rcnn",
        
          title: "Faster RCNN",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/faster-rcnn/";
          
        },
      },{id: "post-fast-rcnn",
        
          title: "Fast RCNN",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/fast-rcnn/";
          
        },
      },{id: "post-deep-ml",
        
          title: "Deep ML",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/deep-ml/";
          
        },
      },{id: "post-the-vegetarian-han-kang",
        
          title: "The Vegetarian -- Han Kang",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/the-vegetarian-han-kang/";
          
        },
      },{id: "post-quotes-i-like",
        
          title: "Quotes I like",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/quotes-i-like/";
          
        },
      },{id: "post-words",
        
          title: "Words",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/words/";
          
        },
      },{id: "post-korean-info-dump",
        
          title: "Korean Info Dump",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/korean-info-dump/";
          
        },
      },{id: "post-unix-install",
        
          title: "unix : install",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/unix-install/";
          
        },
      },{id: "post-os",
        
          title: "OS",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/os/";
          
        },
      },{id: "post-basic-laws-of-success",
        
          title: "Basic Laws of Success",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/basic-laws-of-success/";
          
        },
      },{id: "post-tradeoffs",
        
          title: "Tradeoffs",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/tradeoffs/";
          
        },
      },{id: "post-standard-convolutional-layers",
        
          title: "Standard Convolutional Layers",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/standard-convolutional-layers/";
          
        },
      },{id: "post-mobilenet-v1-architecture",
        
          title: "MobileNet v1 Architecture",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/mobilenet-v1-architecture/";
          
        },
      },{id: "post-make-it-even-faster",
        
          title: "Make it even faster !",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/make-it-even-faster/";
          
        },
      },{id: "post-good-features",
        
          title: "Good Features",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/good-features/";
          
        },
      },{id: "post-depthwise-separable-conv",
        
          title: "Depthwise Separable CONV",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/depthwise-separable-conv/";
          
        },
      },{id: "post-mobilenets",
        
          title: "MobileNets",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/mobilenets/";
          
        },
      },{id: "post-batch-normalization",
        
          title: "Batch Normalization",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/batch-normalization/";
          
        },
      },{id: "post-unix-find",
        
          title: "unix : find",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/unix-find/";
          
        },
      },{id: "post-sym-link-shortcuts-in-linux",
        
          title: "Sym Link  : Shortcuts in Linux",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/sym-link-shortcuts-in-linux/";
          
        },
      },{id: "post-stuff-to-read",
        
          title: "Stuff to Read",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/stuff-to-read/";
          
        },
      },{id: "post-scheduling-algorithms",
        
          title: "Scheduling Algorithms",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/scheduling-algorithms/";
          
        },
      },{id: "post-locks-and-mutexes",
        
          title: "Locks and Mutexes",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/locks-and-mutexes/";
          
        },
      },{id: "post-linux-dirs-explained",
        
          title: "Linux Dirs Explained",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/linux-dirs-explained/";
          
        },
      },{id: "post-type-punning",
        
          title: "Type Punning",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/type-punning/";
          
        },
      },{id: "post-static",
        
          title: "static",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/static/";
          
        },
      },{id: "post-smart-pointers",
        
          title: "Smart Pointers",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/smart-pointers/";
          
        },
      },{id: "post-references-in-c",
        
          title: "References in C++",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/references-in-c/";
          
        },
      },{id: "post-multiple-inheritance",
        
          title: "Multiple Inheritance",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/multiple-inheritance/";
          
        },
      },{id: "post-lvalues-rvalues",
        
          title: "lvalues rvalues",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/lvalues-rvalues/";
          
        },
      },{id: "post-lambdas-and-std-function",
        
          title: "Lambdas and std::function",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/lambdas-and-std-function/";
          
        },
      },{id: "post-inline",
        
          title: "inline",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/inline/";
          
        },
      },{id: "post-inheritance",
        
          title: "Inheritance",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/inheritance/";
          
        },
      },{id: "post-copy-constructor-assignment",
        
          title: "copy : Constructor/Assignment",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/copy-constructor-assignment/";
          
        },
      },{id: "post-constexpr",
        
          title: "constexpr",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/constexpr/";
          
        },
      },{id: "post-casting",
        
          title: "Casting",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/casting/";
          
        },
      },{id: "post-c-linker",
        
          title: "C++ Linker",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/c-linker/";
          
        },
      },{id: "post-c-compiler",
        
          title: "C++ Compiler",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/c-compiler/";
          
        },
      },{id: "post-the-packing-list",
        
          title: "THE packing list",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/the-packing-list/";
          
        },
      },{id: "post-taylor-english",
        
          title: "Taylor English",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/taylor-english/";
          
        },
      },{id: "post-random-info",
        
          title: "Random Info",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/random-info/";
          
        },
      },{id: "post-quotes-man-39-s-search-for-meaning",
        
          title: "Quotes : Man&#39;s Search For Meaning",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/quotes-man-s-search-for-meaning/";
          
        },
      },{id: "post-philosophy-dump",
        
          title: "Philosophy Dump",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/philosophy-dump/";
          
        },
      },{id: "post-philosophy-2",
        
          title: "Philosophy 2",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/philosophy-2/";
          
        },
      },{id: "post-music-facts",
        
          title: "Music Facts",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/music-facts/";
          
        },
      },{id: "post-movies-books-series-recommendations",
        
          title: "Movies/Books/Series Recommendations",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/movies-books-series-recommendations/";
          
        },
      },{id: "post-crime-and-punishment",
        
          title: "Crime and Punishment",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/crime-and-punishment/";
          
        },
      },{id: "post-writing-good-c-14",
        
          title: "Writing good c++14",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/writing-good-c-14/";
          
        },
      },{id: "post-value-categories-by-ben-saks",
        
          title: "Value Categories by Ben Saks",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/value-categories-by-ben-saks/";
          
        },
      },{id: "post-high-performance-systems-in-c",
        
          title: "High Performance systems in C++",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/high-performance-systems-in-c/";
          
        },
      },{id: "post-cppcon-2014-mike-acton-quot-data-oriented-design-and-c-quot",
        
          title: "CppCon 2014: Mike Acton &quot;Data-Oriented Design and C++&quot;",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/cppcon-2014-mike-acton-data-oriented-design-and-c/";
          
        },
      },{id: "post-c-hardware-interaction",
        
          title: "C++ : Hardware Interaction",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/c-hardware-interaction/";
          
        },
      },{id: "post-templates",
        
          title: "Templates",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/templates/";
          
        },
      },{id: "post-oops-stuff",
        
          title: "OOPs Stuff",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/oops-stuff/";
          
        },
      },{id: "post-multithreaded-c-11-and-boost",
        
          title: "MultiThreaded C++11 and Boost",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/multithreaded-c-11-and-boost/";
          
        },
      },{id: "post-memory",
        
          title: "Memory",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/memory/";
          
        },
      },{id: "post-learning-resources",
        
          title: "Learning Resources",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/learning-resources/";
          
        },
      },{id: "post-cpp-con",
        
          title: "Cpp Con",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/cpp-con/";
          
        },
      },{id: "post-c-compilers",
        
          title: "C++ Compilers",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/c-compilers/";
          
        },
      },{id: "post-move",
        
          title: "move( )",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/move/";
          
        },
      },{id: "post-switchcase-vs-ifelse",
        
          title: "SwitchCase vs IfElse",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/switchcase-vs-ifelse/";
          
        },
      },{id: "post-parachutes",
        
          title: "Parachutes",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/parachutes/";
          
        },
      },{id: "post-thread-pool",
        
          title: "thread pool",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/thread-pool/";
          
        },
      },{id: "post-std-vector",
        
          title: "std::vector",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/std-vector/";
          
        },
      },{id: "post-return-value-optimisation",
        
          title: "return value optimisation",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/return-value-optimisation/";
          
        },
      },{id: "post-move-semantics",
        
          title: "move semantics",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/move-semantics/";
          
        },
      },{id: "post-instruct-fine-tuning-rlhf",
        
          title: "Instruct Fine Tuning, RLHF",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/instruct-fine-tuning-rlhf/";
          
        },
      },{id: "post-introduction-to-transformers-w-andrej-karpathy",
        
          title: "Introduction to Transformers w/ Andrej Karpathy",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/introduction-to-transformers-w-andrej-karpathy/";
          
        },
      },{id: "post-build-gpt-from-scratch-andrej-karapthy",
        
          title: "Build GPT from scratch : Andrej Karapthy",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/build-gpt-from-scratch-andrej-karapthy/";
          
        },
      },{id: "post-git-commands",
        
          title: "git commands",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/git-commands/";
          
        },
      },{id: "post-function-pointers",
        
          title: "Function Pointers",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/function-pointers/";
          
        },
      },{id: "post-fold-expressions-c-17",
        
          title: "fold expressions : c++17",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/fold-expressions-c-17/";
          
        },
      },{id: "post-resize",
        
          title: "resize",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/resize/";
          
        },
      },{id: "post-truncate-commands",
        
          title: "truncate commands",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/truncate-commands/";
          
        },
      },{id: "post-piping-commands-in-unix",
        
          title: "piping commands in unix",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/piping-commands-in-unix/";
          
        },
      },{id: "post-unix-grep",
        
          title: "unix : grep",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/unix-grep/";
          
        },
      },{id: "post-unix-chmod",
        
          title: "unix : chmod",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/unix-chmod/";
          
        },
      },{id: "post-llm-briefly",
        
          title: "LLM briefly",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/llm-briefly/";
          
        },
      },{id: "post-knowledge-distillation",
        
          title: "Knowledge Distillation",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/knowledge-distillation/";
          
        },
      },{id: "post-attention-mechanism",
        
          title: "Attention Mechanism",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/attention-mechanism/";
          
        },
      },{id: "post-std-function",
        
          title: "std::function",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/std-function/";
          
        },
      },{id: "post-vtable",
        
          title: "vtable",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/vtable/";
          
        },
      },{id: "post-college-time-google-doc-notes",
        
          title: "College time google doc notes",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/college-time-google-doc-notes/";
          
        },
      },{id: "post-things-to-study",
        
          title: "Things to study",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/things-to-study/";
          
        },
      },{id: "post-cmake",
        
          title: "CMAKE",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/cmake/";
          
        },
      },{id: "post-cmake",
        
          title: "CMake",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/cmake/";
          
        },
      },{id: "post-static-and-dynamic-linking",
        
          title: "Static and Dynamic Linking",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/static-and-dynamic-linking/";
          
        },
      },{id: "post-what-is-the-scope-of-t",
        
          title: "What is the scope of T",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/what-is-the-scope-of-t/";
          
        },
      },{id: "post-poetry",
        
          title: "Poetry",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/poetry/";
          
        },
      },{id: "post-stl-library",
        
          title: "STL Library",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/stl-library/";
          
        },
      },{id: "post-music-reccomendations",
        
          title: "Music Reccomendations.",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/music-reccomendations/";
          
        },
      },{id: "post-debugging-in-torch",
        
          title: "Debugging in Torch",
        
        description: "Practical tips for debugging PyTorch models like a software engineer.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/debugging-in-torch/";
          
        },
      },{id: "post-batching-in-torch",
        
          title: "Batching in Torch",
        
        description: "A CS student&#39;s guide to PyTorch batching rules.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/batching-in-torch/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-joined-samsung-electronics-hq-suwon-korea-as-an-ml-engineer",
          title: 'Joined Samsung Electronics HQ (Suwon, Korea) as an ML Engineer.',
          description: "",
          section: "News",},{id: "news-sketch-plan-generalize-appears-at-the-icml-2025-workshop-on-programmatic-representations-for-agent-learning",
          title: 'Sketch-Plan-Generalize appears at the ICML 2025 Workshop on Programmatic Representations for Agent Learning....',
          description: "",
          section: "News",},{id: "news-reimplemented-gpt-2-from-scratch-trained-it-on-10b-fineweb-edu-tokens-across-8-gpus-33-24-on-hellaswag-and-pushed-its-training-throughput-up-38",
          title: 'Reimplemented GPT-2 from scratch, trained it on 10B FineWeb-edu tokens across 8 GPUs...',
          description: "",
          section: "News",},{id: "news-joined-microsoft-research-india-bangalore-as-a-research-sde-ii-on-the-reasoning-amp-amp-verification-team",
          title: 'Joined Microsoft Research India (Bangalore) as a Research SDE II on the Reasoning...',
          description: "",
          section: "News",},{id: "news-released-evo-harness-a-runner-for-harness-evolution-algorithms-ahe-rrsi-on-any-benchmark",
          title: 'Released evo-harness, a runner for harness-evolution algorithms (AHE, RRSI) on any benchmark.',
          description: "",
          section: "News",},{id: "news-invariant-miner-rules-mined-from-13-training-tasks-lift-the-held-out-apex-agents-pass-rate-from-30-8-to-40-2",
          title: 'invariant-miner: rules mined from 13 training tasks lift the held-out APEX-Agents pass rate...',
          description: "",
          section: "News",},{id: "news-open-sourced-policy-graph-harnesses-graph-controlled-agents-for-τ-bench-telecom-retail-and-airline-with-the-full-methodology-and-which-numbers-are-truly-held-out",
          title: 'Open-sourced policy-graph-harnesses: graph-controlled agents for τ²-bench Telecom, retail and airline, with the full...',
          description: "",
          section: "News",},{id: "projects-gpt-2-from-scratch",
          title: 'GPT-2 from scratch',
          description: "Reimplementing GPT-2 (124M) in PyTorch and making it train fast · Independent · Apr–May 2026",
          section: "Projects",handler: () => {
              window.location.href = "/projects/gpt-2/";
            },},{id: "projects-benchmark-amp-harness-infrastructure",
          title: 'Benchmark &amp;amp; harness infrastructure',
          description: "dsh-bench-harness and evo-harness · Microsoft Research India · 2026",
          section: "Projects",handler: () => {
              window.location.href = "/projects/harness-infrastructure/";
            },},{id: "projects-invariant-miner",
          title: 'invariant-miner',
          description: "Learning verifiers for LLM agents from their own trajectories · Microsoft Research India · 2026, ongoing",
          section: "Projects",handler: () => {
              window.location.href = "/projects/invariant-miner/";
            },},{id: "projects-policy-graph-harnesses-for-τ-bench",
          title: 'Policy-graph harnesses for τ²-bench',
          description: "Making a small model policy-compliant by taking the decisions away from it · Microsoft Research India · Oct–Nov 2026",
          section: "Projects",handler: () => {
              window.location.href = "/projects/policy-graph-harnesses/";
            },},{id: "projects-prophet-inequalities",
          title: 'Prophet inequalities',
          description: "Optimal stopping with limited information · B.Tech projects with Prof. Ashish Chiplunkar, IIT Delhi · Aug 2023 – May 2024",
          section: "Projects",handler: () => {
              window.location.href = "/projects/prophet-inequalities/";
            },},{id: "projects-samsung-electronics-hq",
          title: 'Samsung Electronics HQ',
          description: "On-device ML for TVs · Visual Display Division, AI &amp;amp; Big Data Lab, Suwon · Sep 2024 – Aug 2026 (and an internship in 2023)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/samsung/";
            },},{id: "projects-sketch-plan-generalize",
          title: 'Sketch-Plan-Generalize',
          description: "Learning inductive spatial concepts from a few robot demonstrations · IIT Delhi, Prof. Parag Singla · Aug 2023 – Feb 2024",
          section: "Projects",handler: () => {
              window.location.href = "/projects/sketch-plan-generalize/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%64%69%76%36%35%32@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/div652", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/div652", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
