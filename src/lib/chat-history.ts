export interface ChatHistoryMessage {
  role: "user" | "assistant";
  text: string;
  failed?: boolean;
}

export function getSuccessfulChatHistory(
  messages: readonly ChatHistoryMessage[],
): Array<Pick<ChatHistoryMessage, "role" | "text">> {
  const successfulTurns: Array<Pick<ChatHistoryMessage, "role" | "text">> = [];

  for (let index = 0; index + 1 < messages.length; index += 2) {
    const userMessage = messages[index];
    const assistantMessage = messages[index + 1];

    if (
      userMessage.role === "user" &&
      assistantMessage.role === "assistant" &&
      !assistantMessage.failed
    ) {
      successfulTurns.push(
        { role: "user", text: userMessage.text },
        { role: "assistant", text: assistantMessage.text },
      );
    }
  }

  return successfulTurns.slice(-8);
}
