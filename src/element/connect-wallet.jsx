import { useWeb3 } from '../../context/Web3Context.jsx'

export function useWallet() {
    const { web3, connect } = useWeb3();

    const connectWallet = async () => {
        try {
            await connect();
            return { success: true, web3 };
        }
        catch (error) {
            return { success: false, error };
        }
    }

    return { web3, connectWallet };
}