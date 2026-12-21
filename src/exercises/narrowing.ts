// 19-12-2026
type Shape =
    | { kind: "circle"; radius: number }
    | { kind: "square"; side: number }
    | { kind: "rectangle"; width: number; height: number }
    | { kind: "triangle"; base: number; height: number };

function area(shape: Shape): number {
    switch (shape.kind) {
        case "circle":
            return Math.PI * (shape.radius ** 2);
        case "square":
            return (shape.side ** 2);
        case "rectangle":
            return shape.width * shape.height;
        case "triangle":
            return (shape.base * shape.height) / 2;
        // default:
        //     const _exhaustive: never = shape;
    }
};

console.log(area({ kind: "circle", radius: 5 }));
console.log(area({ kind: "square", side: 4 }));
console.log(area({ kind: "rectangle", width: 3, height: 6 }));


// { type: "text", content: "Hello!" }	"text: Hello!"
// { type: "tool_call", tool: "search", args: {} }	"tool: search"
// { type: "error", message: "rate limit" }	"error: rate limit"
// { foo: "bar" }	"unknown response"
// "just a string"	"unknown response"
// null	"unknown response"

// function handleResponse(response: unknown): string {
//     if (typeof response === "object" && response !== null && "type" in response) {
//         switch (response.type) {
//             case "text":
//                 if (typeof response.content !== "string") return "unknown response";
//                 return `text: ${response.content}`;
//             case "tool_call":
//                 return `tool: ${response.tool}`;
//             case "error":
//                 return `error: ${response.message}`;
//         }
//     };

//     return "unknown response";
// };

// console.log(handleResponse({ type: "text", content: "Hello!" }));
// console.log(handleResponse({ type: "tool_call", tool: "search", args: {} }));
// console.log(handleResponse({ type: "error", message: "rate limit" }));
// console.log(handleResponse({ foo: "bar" }));
// console.log(handleResponse("just a string"));
// console.log(handleResponse(null));


// verifying with other function and using type predicate.
function isTextResponse(x: unknown): x is string {
    return typeof x === "string";
};


// function handleResponseTwo(response: unknown): string {
//     if (typeof response === "object" && response !== null && "type" in response) {
//         switch (response.type) {
//             case "text":
//                 if (isTextResponse(response.content)) return `text: ${response.content}`;
//                 // if (typeof response.content !== "string") return "unknown response";
//                 // return `text: ${response.content}`;
//             case "tool_call":
//                 return `tool: ${response.tool}`;
//             case "error":
//                 return `error: ${response.message}`;
//         }
//     };

//     return "unknown response";
// };

// console.log(handleResponseTwo({ type: "text", content: "Hello! Two" }));

function isNumber(x: unknown): x is number {
    return typeof x === "number";
};

function isUser(x: unknown): x is { name: string; age: number } {
    return (
        typeof x === "object" &&
        x !== null &&
        "name" in x &&
        "age" in x &&
        typeof x.name === "string" &&
        typeof x.age === "number"
    );
};

console.log(isUser(15)); // inválido
console.log(isUser({ name: "John", age: 34 }));


// 19-12-2026
// exercise: extracting to-do data from user message;

type Priority = "low" | "medium" | "high";

type Todo = {
    title: string;
    priority: Priority;
    done: boolean;
};

function parseTodo(input: unknown): Todo | null {
    if (typeof input === "object" &&
        input !== null &&
        "title" in input &&
        "priority" in input &&
        "done" in input) {
            if (typeof input.title === "string" &&
                (input.priority === "low" ||
                input.priority === "medium" ||
                input.priority === "high") &&
                typeof input.done === "boolean"
        ) return { title: input.title, priority: input.priority, done: input.done };
        };
    
    return null;
};

console.log(parseTodo({ title: "Buy milk", priority: "low", done: false }));
console.log(parseTodo({ title: "Buy milk", priority: "urgent", done: false }));
console.log(parseTodo({ title: "Buy milk", priority: "low" }));
console.log(parseTodo({ title: 123, priority: "low", done: false }));
console.log(parseTodo("not an object"));
console.log(parseTodo(null));


type Role = "user" | "assistant" | "system";

type Message = {
    role: Role;
    content: string;
};

function parseMessages(input: unknown): Message[] | null {
    if (!Array.isArray(input)) return null;
    const result: Message[] = [];

    for (const item of input) {
        if (typeof item === "object" &&
            item !== null &&
            "role" in item &&
            "content" in item &&
            (item.role === "user" ||
                item.role === "assistant" ||
                item.role === "system"
            ) &&
            typeof item.content === "string"
        ) {
            result.push({ role: item.role, content: item.content });
        } else {
            return null;
        }
    }

    return result;
};

console.log(parseMessages([
  { role: "user", content: "hi" },
  { role: "assistant", content: "hello" },
])); // array com 2 mensagens

console.log(parseMessages([
  { role: "user", content: "hi" },
  { role: "invalid", content: "x" },
])); // null

console.log(parseMessages("not an array")); // null
console.log(parseMessages([]));             // []

// 21-12-2026 completing what lasted from day 5 and finishing day 6.
class ApiError extends Error {
    constructor(public status: number, message: string) {
        super(message);
    }
};

function handleError(err: unknown): string {
    if (err instanceof ApiError) return `API error ${err.status}: ${err.message}`;
    if (err instanceof Error) return `Error: ${err.message}`;
    return "unknown error";
};

console.log(handleError(new ApiError(429, "rate limit")));
console.log(handleError(new Error("boom")));
console.log(handleError("string"));
console.log(handleError(null));

type ChatResponse = {
    content: string;
    usage: { inputTokens: number; outputTokens: number };
};

async function callLLM(prompt: string): Promise<ChatResponse> {
    await new Promise((r) => setTimeout(r, 100));

    if (prompt === "fail") {
        throw new Error("rate limit");
    };

    const chatResponse: ChatResponse = {
        content: `echo: ${prompt}`,
        usage: {
            inputTokens: 12345,
            outputTokens: 3554
        }
    };

    return chatResponse;
};

async function main() {
    const res = await callLLM("hello");
    console.log(res.content);
    console.log(res.usage.inputTokens);

    try {
        await callLLM("fail");
        console.log("no error");
    } catch(err) {
        if (err instanceof Error) {
            console.log(`Error: ${err.message}`);
        } else {
            console.log("unknown");
        }
    };
};

main();