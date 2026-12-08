import { Tensor } from '../tensor';
import { ArgumentType } from './base';
/**
 * @ignore
 * Get left index in a binary function
 */
export declare const __left_index__: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * @ignore
 * Get right index in a binary function
 */
export declare const __right_index__: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Adds two tensors element-wise.
 */
export declare const add: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Subtracts the second tensor from the first tensor element-wise.
 */
export declare const sub: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Multiplies two tensors element-wise.
 */
export declare const mul: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Divides the first tensor by the second tensor element-wise.
 */
export declare const div: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Raises the first tensor to the power of the second tensor element-wise.
 */
export declare const pow: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Computes the element-wise remainder of the division of the first tensor by the second tensor.
 */
export declare const fmod: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Returns the element-wise maximum of the two tensors.
 */
export declare const maximum: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Returns the element-wise minimum of the two tensors.
 */
export declare const minimum: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Computes the natural logarithm of the input tensor element-wise.
 */
export declare const log: (a: Tensor | number) => Tensor;
/**
 * Computes the square root of the input tensor element-wise.
 */
export declare const sqrt: (a: Tensor | number) => Tensor;
/**
 * Computes the exponential of the input tensor element-wise.
 */
export declare const exp: (a: Tensor | number) => Tensor;
/**
 * Computes the square of the input tensor element-wise.
 */
export declare const square: (a: Tensor | number) => Tensor;
/**
 * Computes the absolute value of the input tensor element-wise.
 */
export declare const abs: (a: Tensor | number) => Tensor;
/**
 * Computes the sign of the input tensor element-wise.
 */
export declare const sign: (a: Tensor | number) => Tensor;
/**
 * Negates the input tensor element-wise.
 */
export declare const neg: (a: Tensor | number) => Tensor;
/**
 * Computes the reciprocal of the input tensor element-wise.
 */
export declare const reciprocal: (a: Tensor | number) => Tensor;
/**
 * Replaces NaN values in the input tensor with 0, positive infinity with a large finite number, and negative infinity with a small finite number.
 */
export declare const nan_to_num: (a: Tensor | number) => Tensor;
/**
 * Reshapes the input tensor to the given shape.
 */
export declare const reshape: (...args: ArgumentType[]) => Tensor;
/**
 * Removes all dimensions of size 1 from the input tensor.
 */
export declare const squeeze: (...args: ArgumentType[]) => Tensor;
/**
 * Adds a dimension of size 1 to the input tensor at the given position.
 */
export declare const unsqueeze: (...args: ArgumentType[]) => Tensor;
/**
 * Expands the input tensor to the given shape.
 */
export declare const expand: (...args: ArgumentType[]) => Tensor;
/**
 * Computes the sine of the input tensor element-wise.
 */
export declare const sin: (a: Tensor | number) => Tensor;
/**
 * Computes the cosine of the input tensor element-wise.
 */
export declare const cos: (a: Tensor | number) => Tensor;
/**
 * Computes the tangent of the input tensor element-wise.
 */
export declare const tan: (a: Tensor | number) => Tensor;
/**
 * Computes the sum of the elements of the input tensor.
 */
export declare const sum: (...args: ArgumentType[]) => Tensor;
/**
 * Computes the mean of the elements of the input tensor.
 */
export declare const mean: (...args: ArgumentType[]) => Tensor;
/**
 * Computes the minimum of the elements of the input tensor.
 */
export declare const min: (...args: ArgumentType[]) => Tensor;
/**
 * Computes the maximum of the elements of the input tensor.
 */
export declare const max: (...args: ArgumentType[]) => Tensor;
/**
 * Transposes the input tensor.
 */
export declare const transpose: (...args: ArgumentType[]) => Tensor;
/**
 * Computes the matrix product of the two input tensors.
 */
export declare const matmul: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Checks if the first tensor is less than the second tensor element-wise.
 */
export declare const lt: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Checks if the first tensor is greater than the second tensor element-wise.
 */
export declare const gt: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Checks if the first tensor is less than or equal to the second tensor element-wise.
 */
export declare const le: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Checks if the first tensor is greater than or equal to the second tensor element-wise.
 */
export declare const ge: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Checks if the first tensor is equal to the second tensor element-wise.
 */
export declare const eq: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Checks if the first tensor is not equal to the second tensor element-wise.
 */
export declare const ne: (a: Tensor | number, b: Tensor | number) => Tensor;
/**
 * Checks if the two tensors are equal element-wise within a given tolerance.
 */
export declare function allclose(a: Tensor, b: Tensor, rtol?: number, atol?: number, equal_nan?: boolean): boolean;
/**
 * Returns the number of elements in the input tensor.
 */
export declare function numel(a: Tensor): number;
/**
 * Flattens the input tensor.
 */
export declare function flatten(input: Tensor, start_dim?: number, end_dim?: number): Tensor;
/**
 * Concatenates tensors along a given dimension.
 */
export declare function cat(tensors: Tensor[], dim?: number): Tensor;
/**
 * Alias for {@link cat}.
 */
export declare const concatenate: typeof cat;
/**
 * Alias for {@link cat}.
 */
export declare const concat: typeof cat;
/**
 * Computes the softmax of the input tensor along the given dimension.
 */
export declare function softmax(input: Tensor, dim: number): Tensor;
/**
 * Clamps all elements in input tensor to the range [min, max].
 */
export declare function clamp(input: Tensor, min: number, max: number): Tensor;
/**
 * Alias for {@link clamp}.
 */
export declare const clip: typeof clamp;
/**
 * Stack tensors along a new dimension.
 */
export declare function stack(tensors: Tensor[], dim?: number): Tensor;
