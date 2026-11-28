
const fs = require("fs");
const path = require("path");
const readline = require("readline");

const filesFolder = path.join(__dirname, "files");

if (!fs.existsSync(filesFolder)) {
    fs.mkdirSync(filesFolder);
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question) {
    return new Promise(resolve => rl.question(question, resolve));
}

function getFilePath(name) {
    if (!name || path.basename(name) !== name) {
        throw new Error("Please enter a valid file name.");
    }

    return path.join(filesFolder, name);
}

async function createFile() {
    const name = await ask("Enter file name: ");
    const content = await ask("Enter file content: ");
    const filePath = getFilePath(name);

    if (fs.existsSync(filePath)) {
        console.log("Error: File already exists.");
        return;
    }

    fs.writeFileSync(filePath, content, "utf8");
    console.log("File created successfully!");
}

async function readFile() {
    const name = await ask("Enter file name: ");
    const filePath = getFilePath(name);

    if (!fs.existsSync(filePath)) {
        console.log("Error: File does not exist.");
        return;
    }

    if (!fs.statSync(filePath).isFile()) {
        console.log("Error: Not a file.");
        return;
    }

    console.log("\n===== FILE CONTENT =====");
    console.log(fs.readFileSync(filePath, "utf8"));
}

async function updateFile() {
    const name = await ask("Enter file name: ");
    const filePath = getFilePath(name);

    if (!fs.existsSync(filePath)) {
        console.log("Error: File does not exist.");
        return;
    }

    if (!fs.statSync(filePath).isFile()) {
        console.log("Error: Not a file.");
        return;
    }

    const content = await ask("Enter additional content: ");

    fs.appendFileSync(filePath, "\n" + content, "utf8");
    console.log("File updated successfully!");
}

async function deleteFile() {
    const name = await ask("Enter file name to delete: ");
    const filePath = getFilePath(name);

    if (!fs.existsSync(filePath)) {
        console.log("Error: File does not exist.");
        return;
    }

    if (!fs.statSync(filePath).isFile()) {
        console.log("Error: Not a file.");
        return;
    }

    const confirm = await ask("Are you sure you want to delete this file? (yes/no): ");

    if (confirm.toLowerCase() === "yes") {
        fs.unlinkSync(filePath);
        console.log("File deleted successfully!");
    } else {
        console.log("Delete cancelled.");
    }
}

function listFiles() {
    const names = fs.readdirSync(filesFolder);

    const regularFiles = names.filter(name => {
        return fs.statSync(path.join(filesFolder, name)).isFile();
    });

    if (regularFiles.length === 0) {
        console.log("No files found.");
        return;
    }

    console.log("\n===== FILE MANAGER LIST =====");

    regularFiles.forEach(name => {
        const filePath = path.join(filesFolder, name);
        const data = fs.readFileSync(filePath, "utf8");

        console.log("\nFull Path: " + filePath);
        console.log("File Name: " + path.basename(name));
        console.log("Extension: " + path.extname(name));
        console.log("Contents: " + data);
        console.log("-----------------------------");
    });
}

async function interactiveMenu() {
    while (true) {
        console.log("\n===== N3 FILE MANAGER =====");
        console.log("1. Create File");
        console.log("2. Read File");
        console.log("3. Update File");
        console.log("4. Delete File");
        console.log("5. List Files");
        console.log("6. Exit");

        const choice = await ask("\nChoose an option: ");

        try {
            switch (choice) {
                case "1":
                    await createFile();
                    break;
                case "2":
                    await readFile();
                    break;
                case "3":
                    await updateFile();
                    break;
                case "4":
                    await deleteFile();
                    break;
                case "5":
                    listFiles();
                    break;
                case "6":
                    console.log("Thank you for using N3 File Manager!");
                    rl.close();
                    return;
                default:
                    console.log("Invalid choice. Please select 1-6.");
            }
        } catch (error) {
            console.log("Error: " + error.message);
        }
    }
}

// Command-line support using process.argv
const args = process.argv.slice(2);

if (args.length > 0) {
    try {
        const command = args[0];
        const name = args[1];
        const content = args.slice(2).join(" ");
        const filePath = getFilePath(name);

        switch (command) {
            case "create":
                if (fs.existsSync(filePath)) {
                    console.log("Error: File already exists.");
                } else {
                    fs.writeFileSync(filePath, content, "utf8");
                    console.log("File created successfully!");
                }
                break;

            case "read":
                if (!fs.existsSync(filePath)) {
                    console.log("Error: File does not exist.");
                } else if (!fs.statSync(filePath).isFile()) {
                    console.log("Error: Not a file.");
                } else {
                    console.log(fs.readFileSync(filePath, "utf8"));
                }
                break;

            case "update":
                if (!fs.existsSync(filePath)) {
                    console.log("Error: File does not exist.");
                } else if (!fs.statSync(filePath).isFile()) {
                    console.log("Error: Not a file.");
                } else {
                    fs.appendFileSync(filePath, "\n" + content, "utf8");
                    console.log("File updated successfully!");
                }
                break;

            case "delete":
                if (!fs.existsSync(filePath)) {
                    console.log("Error: File does not exist.");
                } else if (!fs.statSync(filePath).isFile()) {
                    console.log("Error: Not a file.");
                } else {
                    fs.unlinkSync(filePath);
                    console.log("File deleted successfully!");
                }
                break;

            case "list":
                listFiles();
                break;

            default:
                console.log("Invalid command.");
        }
    } catch (error) {
        console.log("Error: " + error.message);
    }

    rl.close();
} else {
    interactiveMenu();
}
