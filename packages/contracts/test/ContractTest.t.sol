// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test, console} from "forge-std/Test.sol";
import {ERC20Placeholder} from "../src/ERC20Placeholder.sol";
import {ERC721Placeholder} from "../src/ERC721Placeholder.sol";

contract ContractTest is Test {
    ERC20Placeholder erc20;
    ERC721Placeholder erc721;

    function setUp() public {
        erc20 = new ERC20Placeholder("NestToken", "NST");
        erc721 = new ERC721Placeholder("NestNFT", "NNFT");
    }

    function testERC20Name() public {
        assertEq(keccak256(abi.encode(erc20.name())), keccak256(abi.encode("NestToken")));
    }

    function testERC721Name() public {
        assertEq(keccak256(abi.encode(erc721.name())), keccak256(abi.encode("NestNFT")));
    }
}