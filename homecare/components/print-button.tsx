"use client";
import { Button } from "./ui";

export const PrintButton = ({ children }: { children: string }) => <Button onClick={() => window.print()}>{children}</Button>;
