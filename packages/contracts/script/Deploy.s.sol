// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Script, console} from "forge-std/Script.sol";
import {ERC20Placeholder} from "../src/ERC20Placeholder.sol";
import {ERC721Placeholder} from "../src/ERC721Placeholder.sol";

contract DeployScript is Script {
    function run() external {
        vm.startBroadcast();

        ERC20Placeholder erc20 = new ERC20Placeholder("NestToken", "NST");
        console.log("ERC20 deployed at:", address(erc20));

        ERC721Placeholder erc721 = new ERC721Placeholder("NestNFT", "NNFT");
        console.log("ERC721 deployed at:", address(erc721));

        vm.stopBroadcast();
    }
}