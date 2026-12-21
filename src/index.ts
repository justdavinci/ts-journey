const nome: string = "Emerson";
const idade: number = 30;
const ativo: boolean = true;
const nada: null = null;
const indefinido: undefined = undefined;

interface Usuario {
    nome: string;
    idade: number;
};

// declaration merging 
interface Usuario {
    cpf: number;
};

type Produto = {
    nome: string;
    preco: number;
};

// union?
type Status = "loading" | "success" | "error";

interface Status2 {
    valor: Status;
};

const s: Status = "loading";
const s2: Status2 = { valor: "success" };

console.log(s, s2);

const u: Usuario = { nome: "Emerson", idade: 30, cpf: 30314417309 };
const p: Produto = { nome: "Café", preco: 19.9 };

console.log(u, p);


function soma(a: number, b: number) {
    if (a > 0) return a;
    return "negativo";
};

console.log(soma(2, 3));

function identity<T> (x: T): T { return x; };

const a = identity("hello");
const b = identity(42);

console.log(a.toUpperCase());
console.log(b.toFixed(2));

// union types + narrowing (Day 3)
function handle(status: Status) {
    switch (status) {
        case "loading":
            console.log("loading...");
            break;
        case "success":
            console.log("done!");
            break;
        // case "error":
        //     console.log("failed");
        //     break;
        default:
            // const _exhaustive: never = status; // exhaustiveness check
    };
};

handle("loading");



