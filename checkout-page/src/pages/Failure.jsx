export default function Failure() {
  return (
    <div data-test-id="error-state">
      <h2>Payment Failed</h2>
      <span data-test-id="error-message">
        Payment could not be processed
      </span>
    </div>
  );
}
