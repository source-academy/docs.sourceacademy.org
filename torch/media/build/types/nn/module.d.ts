import { Module, Parameter } from './base';
import { Tensor } from '../tensor';
export declare class Linear extends Module {
    weight: Parameter;
    bias: Parameter | null;
    constructor(in_features: number, out_features: number, bias?: boolean);
    forward(input: Tensor): Tensor;
}
export declare class ReLU extends Module {
    constructor();
    forward(input: Tensor): Tensor;
}
export declare class Sigmoid extends Module {
    constructor();
    forward(input: Tensor): Tensor;
}
export declare class Tanh extends Module {
    constructor();
    forward(input: Tensor): Tensor;
}
declare abstract class _ConvNd extends Module {
    weight: Parameter;
    bias: Parameter | null;
    in_channels: number;
    out_channels: number;
    kernel_size: number | number[];
    stride: number | number[];
    padding: number | number[];
    dilation: number | number[];
    groups: number;
    constructor(in_channels: number, out_channels: number, kernel_size: number | number[], stride: number | number[], padding: number | number[], dilation: number | number[], groups: number, bias: boolean, dims: number);
    abstract forward(input: Tensor): Tensor;
}
export declare class Conv1d extends _ConvNd {
    constructor(in_channels: number, out_channels: number, kernel_size: number | number[], stride?: number | number[], padding?: number | number[], dilation?: number | number[], groups?: number, bias?: boolean);
    forward(input: Tensor): Tensor;
}
export declare class Conv2d extends _ConvNd {
    constructor(in_channels: number, out_channels: number, kernel_size: number | number[], stride?: number | number[], padding?: number | number[], dilation?: number | number[], groups?: number, bias?: boolean);
    forward(input: Tensor): Tensor;
}
export declare class LeakyReLU extends Module {
    private negative_slope;
    constructor(negative_slope?: number);
    forward(input: Tensor): Tensor;
}
export declare class MaxPool2d extends Module {
    private kernel_size;
    private stride;
    private padding;
    constructor(kernel_size: number | number[], stride?: number | number[], padding?: number | number[]);
    forward(input: Tensor): Tensor;
}
export declare class Dropout extends Module {
    private p;
    constructor(p?: number);
    forward(input: Tensor): Tensor;
}
export declare class Softmax extends Module {
    private dim;
    constructor(dim: number);
    forward(input: Tensor): Tensor;
}
export declare class Flatten extends Module {
    private start_dim;
    private end_dim;
    constructor(start_dim?: number, end_dim?: number);
    forward(input: Tensor): Tensor;
}
export declare class Conv3d extends _ConvNd {
    constructor(in_channels: number, out_channels: number, kernel_size: number | number[], stride?: number | number[], padding?: number | number[], dilation?: number | number[], groups?: number, bias?: boolean);
    forward(input: Tensor): Tensor;
}
export {};
