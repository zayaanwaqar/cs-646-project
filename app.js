console.log("app.js loaded");

const contractAddress = "0x8975af5f40ff715484B8c942874f58A439B8F453";

const abi = [
    {
        "inputs": [],
        "name": "deposit",
        "outputs": [],
        "stateMutability": "payable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "withdraw",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "name": "balances",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getBalance",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];

let provider;
let signer;
let contract;

async function connectWallet() {
    if (!window.ethereum) {
        alert("Please install MetaMask!");
        return;
    }

    try {
        await ethereum.request({ method: "eth_requestAccounts" });
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();

        const account = await signer.getAddress();
        document.getElementById("account").innerText = "Connected: " + account;

        contract = new ethers.Contract(contractAddress, abi, signer);

        console.log("Wallet connected");
    } catch (err) {
        console.error(err);
    }
}

async function deposit() {
    const amount = document.getElementById("depositAmount").value;
    if (!amount) return alert("Enter an amount!");

    try {
        const tx = await contract.deposit({ value: ethers.utils.parseEther(amount) });
        await tx.wait();
        alert("Deposit successful!");
    } catch (err) {
        console.error(err);
        alert("Deposit failed!");
    }
}

async function withdraw() {
    const amount = document.getElementById("withdrawAmount").value;
    if (!amount) return alert("Enter amount!");

    try {
        const tx = await contract.withdraw(ethers.utils.parseEther(amount));
        await tx.wait();
        alert("Withdraw successful!");
    } catch (err) {
        console.error(err);
        alert("Withdraw failed!");
    }
}

async function getBalance() {
    try {
        const bal = await contract.getBalance();
        document.getElementById("balanceDisplay").innerText =
            ethers.utils.formatEther(bal.toString()) + " CFLR";
    } catch (err) {
        console.error(err);
        alert("Could not fetch balance!");
    }
}

// Attach button events
document.getElementById("connectBtn").onclick = connectWallet;
document.getElementById("depositBtn").onclick = deposit;
document.getElementById("withdrawBtn").onclick = withdraw;
document.getElementById("balanceBtn").onclick = getBalance;
