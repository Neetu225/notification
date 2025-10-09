import React from 'react';

type FlashProviderPropType = {
  children: React.ReactNode;
};

const defaultMessage = {
  type: "",
  message: ""
}

type MessagePropType = {
  type?: "info"|"success"|"error";
  message: string|string[]
}|null;

interface Flash {
  message: MessagePropType,
  setFlash: React.Dispatch<React.SetStateAction<MessagePropType>>
}

const FlashContext = React.createContext<Flash>({} as Flash);

const FlashProvider: React.FC<FlashProviderPropType> = ({ children }) => {
  const [message, setFlash] = React.useState(defaultMessage as MessagePropType);
  return (
    
    <FlashContext.Provider value={{ message, setFlash }}>
      {children}
    </FlashContext.Provider>
  );
};

export { FlashContext, FlashProvider };
