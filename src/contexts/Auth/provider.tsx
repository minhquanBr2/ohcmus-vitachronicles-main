"use client";

import { SESSION_COOKIE } from "@constants";
import { useNotification } from "@contexts";
import { ClientSideCookieClient } from "@utils";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import {
  TaskListResponse,
  ValidationListResponse
} from "types";
import { AuthContext } from "./context";

type AuthProviderProps = {
  children: React.ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const { notify } = useNotification();

  const [isSignIn, setSignIn] = useState(false);
  const [openSignIn, setOpenSignIn] = useState(false);
  const [loadingSignIn, setLoadingSignIn] = useState(false);
  const [loadingSignIn2, setLoadingSignIn2] = useState(false);
  const [loadingLogout, setLoadingLogout] = useState(false);
  const [username, setUsername] = useState<string>();
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [selectedImagesTimeline, setSelectedImagesTimeline] = useState<
    string[]
  >([]);


  const [evaluationList, setEvaluationList] = useState<ValidationListResponse>(
    []
  );
  const [selectedEvaluation, setSelectedEvaluation] = useState("");

  const [taskList, setTaskList] = useState<TaskListResponse>([]);
  const [selectedTask, setSelectedTask] = useState("");

  const signin = useCallback((username: string, password: string) => {
    setLoadingSignIn(true);
    axios
      .post("https://vbs.videobrowsing.org/api/v2/login", {
        username,
        password,
      })
      .then((response) => {
        ClientSideCookieClient.set(SESSION_COOKIE, response.data.sessionId);
        setSignIn(true);
        setUsername(response.data.username);
      })
      .catch((error) => {
        ClientSideCookieClient.remove(SESSION_COOKIE);
        console.log(error);
        setUsername(undefined);
        setLoadingSignIn(false);
        notify("Login failed", "error");
      })
      .finally(() => { });
  }, []);

  const signout = useCallback(() => {
    setLoadingLogout(true);
    const session = ClientSideCookieClient.get(SESSION_COOKIE);
    axios
      .get(`https://vbs.videobrowsing.org/api/v2/logout?session=${session}`)
      .then((response) => {
        ClientSideCookieClient.remove(SESSION_COOKIE);
        notify("Logout successfully", "success");
      })
      .catch((error) => {
        notify("Logout got error", "error");
        console.log(error);
      })
      .finally(() => {
        ClientSideCookieClient.remove(SESSION_COOKIE);
        setSignIn(false);
        setUsername(undefined);
        setLoadingLogout(false);
      });
  }, []);

  // Check session id
  useEffect(() => {
    const session = ClientSideCookieClient.get(SESSION_COOKIE);
    if (session) {
      // console.log("Found session, process to login");
      setLoadingSignIn2(true);
      axios
        .get("/api/user/info")
        .then((response) => {
          ClientSideCookieClient.set(SESSION_COOKIE, response.data.sessionId);
          setUsername(response.data.username);
        })
        .catch((error) => {
          ClientSideCookieClient.remove(SESSION_COOKIE);
          setSignIn(false);
          setLoadingSignIn2(false);
        })
        .finally(() => { });
    } else {
      setUsername("");
      setSignIn(false);
    }
  }, []);

  useEffect(() => {
    const session = ClientSideCookieClient.get(SESSION_COOKIE);
    if (session && username) {
      axios
        .get("/api/user/get-evaluation")
        .then((response) => {
          setSignIn(true);
          setEvaluationList(response.data);
          notify("Login successfully!", "success");
        })
        .catch((error) => {
          setSignIn(false);
          ClientSideCookieClient.remove(SESSION_COOKIE);
          notify("Something went wrong when fetch evaluation list", "error");
          setUsername("");
        })
        .finally(() => {
          setOpenSignIn(false);
          setLoadingSignIn(false);
          setLoadingSignIn2(false);
        });
    } else {
      setSignIn(false);
      setUsername("");
    }
  }, [username]);

  useEffect(() => {
    if (Array.isArray(evaluationList) && evaluationList.length > 0) {
      const evaluation = evaluationList.find(
        (e) => e.id === selectedEvaluation
      );
      if (evaluation && evaluation.taskTemplates) {
        setTaskList(evaluation.taskTemplates);
      }
    }
  }, [evaluationList, selectedEvaluation]);

  return (
    <AuthContext.Provider
      value={{
        isSignIn,

        setSignIn,
        openSignIn,
        setOpenSignIn,
        loadingSignIn,
        loadingSignIn2,
        setLoadingSignIn,

        signin,
        signout,

        username,
        setUsername,

        loadingLogout,
        setLoadingLogout,

        evaluationList,
        selectedEvaluation,
        setSelectedEvaluation,

        taskList,
        selectedTask,
        setSelectedTask,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
