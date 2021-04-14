import React from 'react';
import { useHistory } from 'ice';
import { layout } from '@cool/cool-ui';
import { useMount } from 'cool-hooks';

import editorStore from '@/pages/PlanEditor/editorStore';
import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

// Comps
import { EditorContainer } from '../PlanEditor';

function Container() {
  const history = useHistory();

  useMount(() => {
    window.scrollTo({ top: 0 });
  });

  return (
    <div>
      <layout.PageHeader
        title="推送计划 / 新建计划"
        onBackIconTap={() => {
          history.go(-1);
        }}
        backIcon
      />
      <EditorContainer />
    </div>
  );
}

function PlanCreate() {
  return (
    <officialAccountStore.Provider>
      <editorStore.Provider>
        <Container />
      </editorStore.Provider>
    </officialAccountStore.Provider>
  );
}

export default PlanCreate;
