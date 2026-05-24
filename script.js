const terminal = document.getElementById("terminal");
const input = document.getElementById("input");

let db = {
    user: null,
    coins: 1500,
    customCommands: {}
};

function print(text){
    terminal.innerHTML += "\n" + text;
    terminal.scrollTop = terminal.scrollHeight;
}

function execute(cmd){

    if(db.customCommands[cmd]){
        print(db.customCommands[cmd]);
        return;
    }

    switch(cmd){

        case "help":
            print("Comandos disponíveis.");
            break;

        case "/status":
            print("Cosmic Network: Online");
            break;

        case "/coins":
            print("Saldo: " + db.coins);
            break;

        case "/cosmiccat":
            print(`
 /\\_/\\\\
( o.o )
 > ^ <
`);
            break;

        case "pkg update":
            print("Sistema atualizado.");
            break;

        case "pkg upgrade":
            print("Upgrade concluído.");
            break;

        default:

            if(cmd.startsWith("pkg install ")){

                const pacote =
                    cmd.replace("pkg install ","");

                print("Instalando " + pacote + "...");
                print("[✓] Instalação concluída.");
            }

            else if(cmd.startsWith("/login ")){

                const usuario =
                    cmd.split(" ")[1];

                db.user = usuario;

                print("Login realizado.");
            }

            else if(cmd.startsWith("/dd ")){

                const raw =
                    cmd.substring(4);

                const partes =
                    raw.split(":: texto:");

                if(partes.length === 2){

                    const nome =
                        partes[0].trim();

                    const texto =
                        partes[1].trim();

                    db.customCommands[nome] =
                        texto;

                    print("Comando criado.");
                }
            }

            else{
                print("Comando não encontrado.");
            }
    }
}

input.addEventListener("keydown", e=>{

    if(e.key !== "Enter") return;

    const cmd = input.value.trim();

    print("> " + cmd);

    execute(cmd);

    input.value = "";
});