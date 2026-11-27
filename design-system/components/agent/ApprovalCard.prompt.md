Every change the agent proposes; never applied without Approve.
```jsx
<ApprovalCard title="Confirm 2 orders" summary="They move to To ship" rows={[{label:'WS-1042 · Siti · RM 56.80',before:'To confirm',after:'To ship'}]} notes={['The buyers get a confirmation message.']} />
```
Buyer-facing changes (confirmations, reminders) have no Undo and say so in notes.
