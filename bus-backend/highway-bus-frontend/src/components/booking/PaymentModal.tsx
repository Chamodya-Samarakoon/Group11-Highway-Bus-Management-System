import Card from "../common/Card";
import Input from "../common/Input";
import Button from "../common/Button";

export default function PaymentModal({
    total,
    onClose,
    onPay
}: {
    total: number;
    onClose: () => void;
    onPay: () => void;
}) {
    return (
        <div className="modalOverlay">
            <Card className="paymentCard">
                <h3>Payment Details</h3>
                <p className="muted">Total Amount: <b>LKR {total}</b></p>

                <form className="form" onSubmit={(e) => { e.preventDefault(); onPay(); }}>
                    <Input label="Cardholder Name" placeholder="John Doe" required />
                    <Input label="Card Number" placeholder="xxxx xxxx xxxx xxxx" required />
                    <div className="grid grid--2">
                        <Input label="Expiry (MM/YY)" placeholder="MM/YY" required />
                        <Input label="CVC" placeholder="xxx" type="password" required />
                    </div>

                    <div className="modalActions">
                        <Button variant="secondary" onClick={onClose}>Cancel</Button>
                        <Button type="submit">Pay Now</Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}