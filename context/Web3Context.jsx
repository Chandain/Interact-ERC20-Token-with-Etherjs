import { createContext, useContext, useState } from "react";
import { connectWallet } from "../web3/wallet.js";

const Web3Context = createContext(null);

export function Web3Provider({ children }) {
    const [web3, setWeb3] = useState(null);

    const connect = async () => {
        const data = await connectWallet();
        setWeb3(data);
    }

    return (
        <Web3Context.Provider value={{ web3, connect }}>
            {children}
        </Web3Context.Provider>
    );
}

export function useWeb3() {
    return useContext(Web3Context);
}