import { fibs, fibsRec } from "./fibs";
import { mergeSort } from "./mergesort";

test('fibonacci iteration', () => {
  expect(fibs(4)).toEqual([0,1,1,2]);
});

test('recursive fibonacci ', () => {
  expect(fibsRec(4)).toEqual([0,1,1,2]);
});

test('fibonacci iteration', () => {
  expect(fibs(10)).toEqual([0,1,1,2,3,5,8,13,21,34]);
});

test('recursive fibonacci ', () => {
  expect(fibsRec(10)).toEqual([0,1,1,2,3,5,8,13,21,34]);
});

test('merge sort', () => {
  expect(mergeSort([])).toEqual([]);
});

test('merge sort', () => {
  expect(mergeSort([1,2,3,4,5])).toEqual([1,2,3,4,5]);
});

test('merge sort', () => {
  expect(mergeSort([3,2,1,13,8,5,0,1])).toEqual([0,1,1,2,3,5,8,13]);
});

test('merge sort', () => {
  expect(mergeSort([105,79,100,110])).toEqual([79,100,105,110]);
});