// 18-12-2026
interface User {
    name: string;
    age: number;
};

// use &, because it's type
type Admin = User & { role: "admin"};

const admin: Admin = {
    name: "John",
    age: 27,
    role: "admin"
};

function firstElement<T>(arr: T[]): T | undefined {
    return arr[0]
};

const nums = firstElement([1, 2, 3]); // type: <number>[] returns 1
const strs = firstElement(["a", "b"]); // type: <string>[] returns "a"
const empty = firstElement<number>([]); // type: ??? <T> explicit when TS can't infer correctly.

console.log (nums, strs, empty);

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
console.log(isUser({ name: "John", age: "34" }));
