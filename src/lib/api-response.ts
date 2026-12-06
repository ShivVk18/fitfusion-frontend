import { NextResponse } from "next/server";
import { ZodError } from "zod";

export class ApiError extends Error {
  statusCode: number;
  errors: unknown[];

  constructor(statusCode: number, message: string, errors: unknown[] = []) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export function ok<T>(data: T, message = "Success", status = 200) {
  return NextResponse.json(
    {
      statusCode: status,
      data,
      message,
      success: true,
    },
    { status }
  );
}

export function created<T>(data: T, message = "Created") {
  return ok(data, message, 201);
}

export function fail(error: unknown) {
  if (error instanceof ApiError) {
    return NextResponse.json(
      {
        statusCode: error.statusCode,
        data: null,
        message: error.message,
        errors: error.errors,
        success: false,
      },
      { status: error.statusCode }
    );
  }

  if (error instanceof ZodError) {
    const firstIssue = error.issues[0];
    return NextResponse.json(
      {
        statusCode: 400,
        data: null,
        message: firstIssue
          ? `${firstIssue.path.join(".")}: ${firstIssue.message}`
          : "Validation error",
        errors: error.issues,
        success: false,
      },
      { status: 400 }
    );
  }

  console.error("[API Error]", error);
  const message =
    error instanceof Error ? error.message : "Internal server error";
  return NextResponse.json(
    {
      statusCode: 500,
      data: null,
      message,
      success: false,
    },
    { status: 500 }
  );
}
