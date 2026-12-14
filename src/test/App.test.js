import {  fireEvent, render, screen } from '@testing-library/react';
import App from '../App';

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/implemente/i);
  expect(linkElement).toBeInTheDocument();
});

test('addition works correctly', () => {
  render(<App />);
  const field1 = screen.getByTestId("number1Addition");
  const field2 = screen.getByTestId("number2Addition");
  const additionButton = screen.getByTestId("additionButton");
  fireEvent.change(field1, {target: {value: 3}});
  fireEvent.change(field2, {target: {value: 5}});
  fireEvent.click(additionButton);
  const expectedElement = screen.getByText("Result: 8");
  expect(expectedElement).toBeInTheDocument();
})

test('division by zero is handled gracefully', () => {
  render(<App />);
  const field1 = screen.getByTestId("number1Division");
  const field2 = screen.getByTestId("number2Division");
  const additionButton = screen.getByTestId("divisionButton");
  fireEvent.change(field1, {target: {value: 3}});
  fireEvent.change(field2, {target: {value: 0}});
  fireEvent.click(additionButton);
  const expectedElement = screen.getByText("Result: 0");
  expect(expectedElement).toBeInTheDocument();
})

test('division by null value is handled gracefully', () => {
  render(<App />);
  const field1 = screen.getByTestId("number1Division");
  const additionButton = screen.getByTestId("divisionButton");
  fireEvent.change(field1, {target: {value: 3}});
  fireEvent.click(additionButton);
  const expectedElement = screen.getByText("Result: 0");
  expect(expectedElement).toBeInTheDocument();
})