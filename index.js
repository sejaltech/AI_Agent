import { createAgent } from "langchain";
import { ChatOllama } from "@langchain/ollama";
import { TavilySearch } from "@langchain/tavily";

const accessInternet = new TavilySearch({
  maxResults: 5,
  includeDomains: ["google.com", "hindutimes.com"],
  excludeDomains: ["youtube.com"],
  searchDepth: "advanced",
  tavilyApiKey: "",
});


let ollama = new ChatOllama({
model: "qwen2.5:latest",


  temperature: 0.1
});


let agent = createAgent({
  model: ollama,
  tools: [accessInternet]
});

const run = async () => {
  try {
    let response = await agent.invoke({
  messages: [
    {
      role: "user",
      content: "What was the result of the India vs Pakistan match held on Feb 15 2026?"

    }
  ]
});



    console.log(response);
  } catch (e) {
    console.log(e);
  }
};

run();