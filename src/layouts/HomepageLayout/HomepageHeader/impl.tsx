import { useAuth, useHomepage } from "@contexts";
import { InputDropdown } from "@shared-components";
import { useCallback } from "react";
import { HeaderLogo } from "./HeaderLogo";
import { HeaderMenu } from "./HeaderMenu";
import "./styles.sass";

export function HomepageHeader() {
  const {
    evaluationList,
    isSignIn,
    setOpenSignIn,
    selectedEvaluation,
    setSelectedEvaluation,
    taskList,
    selectedTask,
    setSelectedTask,
  } = useAuth();

  const { userMode, setUserMode } = useHomepage();

  const openSignInPopup = useCallback(
    () => setOpenSignIn(true),
    [setOpenSignIn]
  );
  
  // console.log(evaluationList);

  return (
    <div className="homepage-header">
      <HeaderLogo />

      {/* 🔽 userMode Dropdown */}
      <InputDropdown
        options={[
          { value: 'novice', label: 'Novice' },
          { value: 'expert', label: 'Expert' },
        ]}
        value={userMode}
        onChange={setUserMode}
        defaultValue="novice"
        showDefaultText={false}
        className="homepage-header__user-mode"
        style={{ width: 120 }}
      />

      {isSignIn ? (
        <div className="homepage-header__logged-in">

          <InputDropdown
            options={
              Array.isArray(evaluationList)
                ? evaluationList.map((eva) => ({
                    value: eva.id,
                    label: `Evaluation: ${eva.name}`,
                  }))
                : []
            }
            value={selectedEvaluation}
            onChange={setSelectedEvaluation}
            defaultValue={
              Array.isArray(evaluationList) && evaluationList.length > 0
                ? evaluationList[0].id
                : ""
            }
            showDefaultText={false}
            className="homepage-header__logged-in__evaluation"
            style={{
              width: Array.isArray(evaluationList)
                ? Math.max.apply(null,
                  evaluationList.map(function (o) { return o.name.length; })) * 18 : 240
            }}
          />

          <InputDropdown
            options={
              Array.isArray(taskList)
                ? taskList.map((task) => ({
                    value: task.templateId,
                    label: `Task: ${task.name}`,
                  }))
                : []
            }
            value={selectedTask}
            onChange={setSelectedTask}
            defaultValue={
              Array.isArray(taskList) && taskList.length > 0
                ? taskList[0].templateId
                : ""
            }
            showDefaultText={false}
            className="homepage-header__logged-in__task" style={{
              width: Array.isArray(taskList)
                ? Math.max.apply(null,
                  taskList.map(function (o) { return o.name.length; })) * 18 : 240
            }}
          />
          <HeaderMenu />
        </div>
      ) : (
        <button className="homepage-header__signin" onClick={openSignInPopup}>
          {/* <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            color="white"
          >
            <path
              d="M15 3H16.2C17.8802 3 18.7202 3 19.362 3.32698C19.9265 3.6146 20.3854 4.07354 20.673 4.63803C21 5.27976 21 6.11985 21 7.8V16.2C21 17.8802 21 18.7202 20.673 19.362C20.3854 19.9265 19.9265 20.3854 19.362 20.673C18.7202 21 17.8802 21 16.2 21H15M10 7L15 12M15 12L10 17M15 12L3 12"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg> */}
          <span>Login</span>
        </button>
      )}
    </div>
  );
}
