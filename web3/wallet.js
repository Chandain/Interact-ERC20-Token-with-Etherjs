import { ethers } from "ethers";

export async function connectWallet() {
    console.log("connectWallet function called!");

    if (!window.ethereum) {
        alert("MetaMask is not installed. Please install it to use this app.");
        return;
    }
    else {
        try {
            const chainId = await window.ethereum.request({
                method: 'eth_chainId'
            });
            console.log("Current chainId:", chainId);
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            const provider = new ethers.BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();
            const address = await signer.getAddress();
            console.log(address);
            return { provider, signer, address };
        }
        catch (error) {
            console.log(error);
        }
    }
}
